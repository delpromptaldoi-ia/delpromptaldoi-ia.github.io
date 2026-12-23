import asyncio, json, sys, zipfile
sys.path.insert(0, 'tests'); from forja_test import Harness
OK = []
def check(c, m): OK.append((bool(c), m)); print(('✓ ' if c else '✗ ') + m)

async def reply(prov, system, user, info):
    if 'Respondes SOLO con JSON' in system:   # pregunta generada: primero con cita inventada, luego con cita real
        reply.n = getattr(reply, 'n', 0) + 1
        frag = user.split('»):\n', 1)[1]; real = ' '.join(frag.split()[5:17])
        cita = 'esta frase no aparece en ninguna parte del curso de verdad' if reply.n == 1 else real
        return ('j', {'t': 'Título simulado', 'i': 'Idea simulada.', 'p': '¿Pregunta simulada?', 'o': ['A', 'B', 'C'], 'c': 1, 'cita': cita})
    if 'tutor socrático' in system and 'reto' in system: return ('t', 'Bien planteado. ¿Qué verbo observable usarías? ¿Cómo sabrías que la actividad practica ese resultado?')
    if 'tutor socrático' in system: return ('t', 'Según el fragmento, «esto lo he inventado yo para la prueba de citas». ¿Qué opinas?')
    return ('t', 'ok')

async def main():
    async with Harness('index.html', reply) as h:
        p = h.page
        check(not h.errors, 'sin errores al cargar')
        # ejemplo sin clave
        await p.click('#btnEjemplo'); await p.wait_for_timeout(300)
        check(await p.locator('.nu-msg').count() == 5, 'el ejemplo muestra la conversación precalculada')
        check(await p.locator('.nu-nv').count() == 0, 'la cita del ejemplo existe en la transcripción')
        for l in ('en', 'pt'):
            await h.idioma(l); check(await p.locator('.nu-msg').count() == 5, f'ejemplo en {l}')
        fl = await h.faltan_traducciones(); check(fl == [], 'sin huecos de traducción ' + str(fl[:8]))
        await h.idioma('es')
        # predicción → ver → respuesta incorrecta y correcta
        await p.check('input[name=pred][value="0"]'); await p.click('#btnPred'); await p.wait_for_timeout(200)
        check(await p.locator('.nu-video iframe').count() == 1, 'tras predecir se carga el vídeo')
        await p.check('input[name=resp][value="0"]'); await p.click('[data-conf=s]'); await p.click('#btnResp'); await p.wait_for_timeout(200)
        check('No es esa' in await p.inner_text('#respFb'), 'respuesta incorrecta detectada por el código')
        await p.check('input[name=resp][value="1"]'); await p.click('#btnResp'); await p.wait_for_timeout(200)
        fb = await p.inner_text('#respFb'); check('Correcto' in fb and 'corregido tu predicción' in fb, 'acierto y feedback de la predicción')
        # tutor con clave simulada: cita inventada
        await p.evaluate("localStorage.setItem(PROV[getProv()].k,'sk-test-clave-larga-de-prueba-123')")
        await p.evaluate("S.esEjemplo=false; S.cur='S2_01_01'; go(3)"); await p.wait_for_timeout(200)
        await p.click('#btnChat'); await p.wait_for_selector('#mEnvio.on'); await p.check('#envioOk'); await p.click('#envioSi')
        await h.esp("document.querySelectorAll('.nu-msg.tu').length>=1")
        check(await p.locator('.nu-nv').count() == 1, 'la cita inventada del tutor se marca con ⚠')
        check('Del prompt al DOI' in h.seen[-1]['system'] and 'FRAGMENTO' in h.seen[-1]['system'], 'el tutor recibe el fragmento')
        await p.fill('#chatIn', 'Mi correo es ana.perez@umh.es y creo que es la entrada'); await p.click('#btnChat'); await h.esp("document.querySelectorAll('.nu-msg.tu').length>=2")
        check('ana.perez@umh.es' not in json.dumps(h.seen[-1]), 'el correo se enmascara antes de enviarlo')
        # pregunta generada: la primera con cita falsa se reintenta, la segunda pasa
        await p.evaluate("delete microDe('S2_01_02').c; S.cur='S2_01_02'; go(3)"); await p.wait_for_timeout(200)
        await p.click('#btnGenQ'); await h.esp("S.gen['S2_01_02']")
        check(await p.evaluate("S.gen['S2_01_02'].ok") and reply.n == 2, 'cita falsa rechazada; reintento con cita real aceptado')
        check(await p.locator('input[name=pred]').count() == 3, 'la pregunta generada entra en el ciclo')
        # diagnóstico
        await p.evaluate('go(1)'); await p.fill('#pAsig', 'Bioestadística')
        for i, c in enumerate([0, 1, 2, 0, 1, 2]): await p.check(f'input[name=dq{i}][value="{c}"]')
        await p.click('#btnDiag'); await p.wait_for_timeout(200)
        check(await p.locator('#itinSes details').count() == 4, 'itinerario con 4 sesiones')
        check(await p.locator('.nu-mp').count() == 179, '179 micropíldoras en el itinerario')
        # retos
        await p.evaluate('go(4)'); await p.fill('#rt2', 'Resultado: calcular e interpretar un intervalo de confianza. Actividad: práctica con datos reales del hospital. Pregunta: interpreta este intervalo de confianza del 95 % para la media de la presión arterial y di qué significa para un paciente concreto.')
        await p.click('[data-rtfb="2"]'); await h.esp("(S.retos[2].chat||[]).length")
        check('verbo observable' in await p.inner_text('#reto2'), 'el tutor revisa el reto con preguntas')
        await p.click('[data-rtok="2"]'); check(not (await p.evaluate("S.retos[2].hecho")), 'menos de 40 palabras no cuenta como hecho')
        # entrega
        await p.evaluate('go(5)'); await p.fill('#eOrcid', '0000-0002-5519-4574'); await p.fill('#eUrl', 'http://x.com'); await p.fill('#eDoi', '10.1000/abc')
        check((await p.inner_text('#entComp')).count('⚠') == 3, 'ORCID, URL y DOI erróneos detectados')
        await p.fill('#eOrcid', '0000-0002-5519-4573'); await p.fill('#eNombre', 'Ana Prueba')
        f = await h.descarga('#btnExped', '/tmp/exp.docx'); x = zipfile.ZipFile('/tmp/exp.docx').read('word/document.xml').decode()
        check('Bioestadística' in x and 'Ana Prueba' in x, 'expediente Word con perfil y progreso')
        # modo autor: exportar e importar
        await p.evaluate('go(6)'); f = await h.descarga('#btnAutExp', '/tmp/banco.json'); b = json.load(open('/tmp/banco.json'))
        check('S2_01_02' in b['preguntas'] and 'S2_01_01' not in b['preguntas'], 'el banco exporta solo preguntas con cita comprobada')
        # persistencia
        await p.reload(); await p.wait_for_timeout(700)
        check(await p.evaluate("S.perfil.asig") == 'Bioestadística' and await p.evaluate("S.prog['S1_03_01'].ok"), 'el progreso sobrevive a recargar')
        # sin red
        await h.ctx.set_offline(True); await p.evaluate("S.cur='S1_05_01'; go(3)"); await p.wait_for_timeout(200)
        await p.check('input[name=resp][value="0"]'); await p.click('[data-conf=d]'); await p.click('#btnResp'); await p.wait_for_timeout(200)
        check(await p.locator('#respFb div').count() == 1, 'la práctica funciona sin red'); await h.ctx.set_offline(False)
        check(await h.csp_bloquea(), 'la CSP bloquea orígenes no permitidos')
        # capturas
        for l in ('es', 'en', 'pt'):
            await h.idioma(l)
            for i, n in ((0, 'inicio'), (2, 'itin'), (3, 'micro'), (4, 'retos'), (5, 'entrega'), (6, 'autor')):
                await p.evaluate(f'go({i})'); await p.wait_for_timeout(150); await h.shot(f'/tmp/sh_{l}_{n}.png')
        check(not await h.desborde_movil("go(3)"), 'sin desborde horizontal en móvil (micropíldora)')
        check(not await h.desborde_movil("go(2)"), 'sin desborde horizontal en móvil (itinerario)')
        check(not h.errors, 'sin errores de JavaScript: ' + '; '.join(h.errors[:3]))
    print(f"\n{sum(o for o, _ in OK)}/{len(OK)} pruebas")
asyncio.run(main())
