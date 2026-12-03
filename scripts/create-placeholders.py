from PIL import Image, ImageDraw

for name, label in [("hero-portrait.webp", "hero portrait"), ("profile-portrait.webp", "profile portrait")]:
    image = Image.new("RGB", (900, 1125), "#D6C8B5")
    draw = ImageDraw.Draw(image)
    draw.rectangle((54, 54, 846, 1071), outline="#783E42", width=3)
    draw.line((110, 925, 790, 245), fill="#F3EFE7", width=10)
    draw.line((110, 245, 790, 925), fill="#F3EFE7", width=10)
    draw.text((90, 980), f"Replace with {label}", fill="#252525")
    image.save(f"public/images/{name}", "WEBP", quality=90)
