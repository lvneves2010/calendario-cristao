"""Gera o ícone do Calendário Cristão (calendário com cruz sobre fundo vinho).

Uso (na raiz do projeto):  python assets/gerar_icone.py
Depois:                    npx capacitor-assets generate --android

Saídas em assets/ (fontes do @capacitor/assets) e src/assets/icone_app.png
(usado na tela de abertura).
"""
import os

from PIL import Image, ImageDraw

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAIDA = os.path.join(RAIZ, 'assets')
SS = 2
N = 1024 * SS

VINHO_CLARO = (166, 38, 74)
VINHO_ESCURO = (102, 16, 42)
DOURADO = (212, 160, 23)


def fundo():
    """Gradiente diagonal vinho (camada de fundo do adaptive icon)."""
    pequeno = Image.new('RGB', (256, 256))
    px = pequeno.load()
    for y in range(256):
        for x in range(256):
            t = (x + y) / 510
            px[x, y] = tuple(int(a + (b - a) * t) for a, b in zip(VINHO_CLARO, VINHO_ESCURO))
    return pequeno.resize((N, N), Image.BICUBIC).convert('RGBA')


def frente():
    """Calendário com cruz, dentro da área segura (~60% central) do adaptive icon."""
    img = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    s = N / 1024
    x0, y0, x1, y1 = 322 * s, 322 * s, 702 * s, 708 * s

    sombra = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    ImageDraw.Draw(sombra).rounded_rectangle((x0 + 10 * s, y0 + 16 * s, x1 + 10 * s, y1 + 16 * s), radius=48 * s, fill=(40, 0, 12, 90))
    img.alpha_composite(sombra)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((x0, y0, x1, y1), radius=48 * s, fill=(255, 255, 255, 255))
    # faixa superior
    d.rounded_rectangle((x0, y0, x1, y0 + 110 * s), radius=48 * s, fill=DOURADO + (255,))
    d.rectangle((x0, y0 + 60 * s, x1, y0 + 110 * s), fill=DOURADO + (255,))
    # argolas
    for cx in (420 * s, 604 * s):
        d.rounded_rectangle((cx - 16 * s, y0 - 40 * s, cx + 16 * s, y0 + 46 * s), radius=16 * s, fill=(70, 8, 28, 255))
    # cruz
    d.rounded_rectangle((488 * s, 466 * s, 536 * s, 672 * s), radius=10 * s, fill=VINHO_ESCURO + (255,))
    d.rounded_rectangle((436 * s, 516 * s, 588 * s, 564 * s), radius=10 * s, fill=VINHO_ESCURO + (255,))
    return img


def salvar(img, nome, tamanho=1024):
    img.resize((tamanho, tamanho), Image.LANCZOS).save(os.path.join(SAIDA, nome))


if __name__ == '__main__':
    os.makedirs(SAIDA, exist_ok=True)
    f, b = frente(), fundo()
    completo = b.copy()
    completo.alpha_composite(f)

    salvar(b, 'icon-background.png')
    salvar(f, 'icon-foreground.png')
    salvar(completo, 'icon-only.png')
    completo.resize((512, 512), Image.LANCZOS).save(os.path.join(SAIDA, 'icone_playstore_512.png'))
    completo.resize((320, 320), Image.LANCZOS).save(os.path.join(RAIZ, 'src', 'assets', 'icone_app.png'))
    completo.resize((64, 64), Image.LANCZOS).save(os.path.join(RAIZ, 'src', 'assets', 'icon', 'favicon.png'))

    # splash: fundo branco com o ícone pequeno no centro
    for nome in ('splash.png', 'splash-dark.png'):
        splash = Image.new('RGBA', (2732, 2732), (255, 255, 255, 255) if nome == 'splash.png' else (18, 18, 18, 255))
        ic = completo.resize((520, 520), Image.LANCZOS)
        mascara = Image.new('L', ic.size, 0)
        ImageDraw.Draw(mascara).rounded_rectangle((0, 0, 519, 519), radius=110, fill=255)
        splash.paste(ic, ((2732 - 520) // 2, (2732 - 520) // 2), mascara)
        splash.convert('RGB').save(os.path.join(SAIDA, nome))
    print('ok')
