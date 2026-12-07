from pathlib import Path
import math
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "public" / "images"
OUTPUT = ROOT / "portfolio-showreel.mp4"
WIDTH, HEIGHT, FPS = 1280, 720, 24
BG = (7, 7, 7)
CREAM = (255, 251, 212)
MUTED = (163, 163, 163)
RED = (198, 17, 8)
GREEN = (0, 105, 55)

FONT_DIR = Path("C:/Windows/Fonts")


def font(name, size):
    candidates = {
        "display": ["impact.ttf", "bahnschrift.ttf", "arialbd.ttf"],
        "body": ["arial.ttf", "calibri.ttf"],
        "serif": ["georgiab.ttf", "georgia.ttf"],
        "mono": ["consola.ttf", "cour.ttf"],
    }[name]
    for candidate in candidates:
        path = FONT_DIR / candidate
        if path.exists():
            return ImageFont.truetype(str(path), size=size)
    return ImageFont.load_default()


FONTS = {
    "hero": font("display", 106),
    "heading": font("display", 68),
    "project": font("display", 58),
    "subhead": font("display", 31),
    "body": font("body", 23),
    "small": font("body", 18),
    "label": font("mono", 15),
    "tag": font("mono", 14),
}


def image_fit(path, size, crop=True):
    image = Image.open(path).convert("RGBA")
    width, height = size
    scale = max(width / image.width, height / image.height) if crop else min(width / image.width, height / image.height)
    resized = image.resize((round(image.width * scale), round(image.height * scale)), Image.Resampling.LANCZOS)
    if crop:
        x = (resized.width - width) // 2
        y = (resized.height - height) // 2
        return resized.crop((x, y, x + width, y + height))
    canvas = Image.new("RGBA", size, (0, 0, 0, 0))
    canvas.alpha_composite(resized, ((width - resized.width) // 2, (height - resized.height) // 2))
    return canvas


def base_scene(section, number, progress):
    canvas = Image.new("RGB", (WIDTH, HEIGHT), BG)
    draw = ImageDraw.Draw(canvas)
    draw.rectangle((24, 24, WIDTH - 24, HEIGHT - 24), outline=(55, 52, 43), width=1)
    draw.text((58, 45), "MAHADI HASAN  /  PORTFOLIO", font=FONTS["label"], fill=CREAM)
    draw.text((WIDTH - 270, 45), section.upper(), font=FONTS["label"], fill=RED)
    draw.line((58, 77, WIDTH - 58, 77), fill=(43, 43, 43), width=1)
    draw.text((58, HEIGHT - 56), "MDMAHADIH673  ·  SOFTWARE PORTFOLIO", font=FONTS["label"], fill=(128, 126, 112))
    draw.text((WIDTH - 112, HEIGHT - 58), f"{number:02d} / 07", font=FONTS["label"], fill=CREAM)
    return canvas, draw


def wrap_text(draw, text, font_obj, max_width):
    words, lines, current = text.split(), [], ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if draw.textbbox((0, 0), candidate, font=font_obj)[2] <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def draw_paragraph(draw, text, xy, font_obj, color, max_width, gap=9):
    x, y = xy
    for line in wrap_text(draw, text, font_obj, max_width):
        draw.text((x, y), line, font=font_obj, fill=color)
        y += font_obj.size + gap
    return y


def draw_tag(draw, text, x, y, color=(45, 45, 45), text_color=CREAM):
    bbox = draw.textbbox((0, 0), text, font=FONTS["tag"])
    width = bbox[2] + 24
    draw.rounded_rectangle((x, y, x + width, y + 34), radius=4, fill=color, outline=(75, 75, 75), width=1)
    draw.text((x + 12, y + 8), text, font=FONTS["tag"], fill=text_color)
    return width


def hero(progress):
    canvas, draw = base_scene("INTRODUCTION", 1, progress)
    draw.rectangle((58, 126, 69, 158), fill=RED)
    draw.text((86, 130), "FULL-STACK WEB DEVELOPER", font=FONTS["label"], fill=CREAM)
    # Oversized typographic name anchors the opening.
    draw.text((54, 190), "MAHADI", font=FONTS["hero"], fill=RED, stroke_width=1)
    draw.text((54, 286), "HASAN", font=FONTS["hero"], fill=RED, stroke_width=1)
    draw.text((62, 425), "MERN STACK DEVELOPER", font=FONTS["subhead"], fill=CREAM)
    draw_paragraph(draw, "A computer science student learning by building useful, full-stack web applications.", (62, 476), FONTS["body"], MUTED, 555)
    draw_tag(draw, "REACT", 62, 575, color=(37, 37, 37))
    draw_tag(draw, "NEXT.JS", 153, 575, color=(37, 37, 37))
    draw_tag(draw, "MERN", 259, 575, color=(37, 37, 37))
    cutout = image_fit(ASSETS / "mahadi-hero-cutout.png", (610, 610), crop=False)
    cutout = cutout.resize((round(610 * (1 + 0.025 * progress)), round(610 * (1 + 0.025 * progress))), Image.Resampling.LANCZOS)
    canvas.paste(cutout, (WIDTH - 640 - int(progress * 20), 100 - int(progress * 12)), cutout)
    return canvas


def story(progress):
    canvas, draw = base_scene("ABOUT", 2, progress)
    portrait = image_fit(ASSETS / "about-portrait.jpg", (430, 485)).convert("RGB")
    portrait = Image.blend(portrait, Image.new("RGB", portrait.size, (28, 25, 18)), 0.10)
    canvas.paste(portrait, (760, 139))
    draw.rectangle((750, 129, 1200, 634), outline=(103, 95, 74), width=2)
    draw.text((64, 145), "STUDENT  ·  BUILDER  ·  CRICKET FAN", font=FONTS["label"], fill=RED)
    draw.text((60, 207), "LEARNING", font=FONTS["heading"], fill=CREAM)
    draw.text((60, 272), "BY DOING.", font=FONTS["heading"], fill=RED)
    draw_paragraph(draw, "Currently pursuing a Diploma in Computer Science. I enjoy programming, making practical projects, and playing cricket.", (64, 375), FONTS["body"], MUTED, 610, gap=11)
    draw.line((64, 548, 650, 548), fill=(52, 52, 52), width=1)
    draw.text((64, 568), "SSC 2023", font=FONTS["subhead"], fill=CREAM)
    draw.text((330, 575), "DIPLOMA IN COMPUTER SCIENCE  /  RUNNING", font=FONTS["label"], fill=MUTED)
    return canvas


def skills(progress):
    canvas, draw = base_scene("SKILLS", 3, progress)
    draw.text((62, 145), "BUILD. LEARN. REPEAT.", font=FONTS["heading"], fill=CREAM)
    draw.text((62, 218), "FULL-STACK TOOLKIT", font=FONTS["heading"], fill=RED)
    draw_paragraph(draw, "Growing through hands-on practice across modern frontend, backend, and database tools.", (66, 317), FONTS["body"], MUTED, 970)
    groups = [
        ("FRONTEND", ["React", "Next.js", "TypeScript", "Tailwind CSS"]),
        ("BACKEND", ["Node.js", "Express.js", "REST APIs"]),
        ("DATA & AUTH", ["MongoDB", "Better Auth", "JWT"]),
    ]
    x_positions = [65, 468, 871]
    for x, (title, tags) in zip(x_positions, groups):
        draw.rectangle((x, 430, x + 342, 605), fill=(13, 13, 13), outline=(47, 47, 47), width=2)
        draw.rectangle((x, 430, x + 7, 605), fill=RED)
        draw.text((x + 24, 452), title, font=FONTS["subhead"], fill=CREAM)
        y = 510
        for idx, tag in enumerate(tags):
            col = idx % 2
            row = idx // 2
            draw_tag(draw, tag, x + 24 + col * 152, y + row * 43, color=(28, 28, 28))
    return canvas


PROJECTS = [
    ("BOOKNOOK", "Community library for discovering, sharing, and borrowing books.", "project-booknook.png", ["NEXT.JS", "TYPESCRIPT", "EXPRESS", "MONGODB"], (7, 166, 86)),
    ("BANGLA NEWS 24", "A Bengali news experience with categories and responsive editorial layouts.", "project-banglanews-real.png", ["NEXT.JS", "REACT", "TAILWIND"], RED),
    ("BAZAR DOR", "A daily essentials price tracker built for clear local market comparisons.", "project-bazardor-real.png", ["NEXT.JS", "REACT", "VERCEL"], (232, 163, 20)),
    ("FITLOG", "A workout companion for planning routines and tracking training sessions.", "project-fitlog-real.png", ["REACT", "JAVASCRIPT", "TAILWIND"], (123, 84, 196)),
]


def project_scene(item, number, progress):
    title, description, filename, tags, accent = item
    canvas, draw = base_scene("SELECTED PROJECTS", number, progress)
    draw.rectangle((60, 131, 72, 165), fill=accent)
    draw.text((91, 140), f"FEATURED PROJECT  /  {number - 3:02d}", font=FONTS["label"], fill=MUTED)
    draw.text((60, 195), title, font=FONTS["project"], fill=CREAM)
    draw_paragraph(draw, description, (64, 277), FONTS["body"], MUTED, 465, gap=11)
    x, y = 64, 406
    for tag in tags:
        width = draw_tag(draw, tag, x, y, color=(28, 28, 28))
        x += width + 10
        if x > 520:
            x, y = 64, y + 46
    draw.rounded_rectangle((64, 535, 287, 592), radius=5, fill=accent)
    draw.text((85, 552), "VIEW PROJECT  ↗", font=FONTS["label"], fill=CREAM)
    preview = image_fit(ASSETS / filename, (620, 390))
    # Small parallax-in motion with a subtle border.
    canvas.paste(preview, (600 + int((1 - progress) * 45), 174))
    draw.rectangle((594, 168, 1231, 570), outline=(82, 78, 65), width=2)
    draw.rectangle((594, 168, 1231, 174), fill=accent)
    draw.text((600, 591), f"{number - 3:02d}  /  {title}", font=FONTS["label"], fill=MUTED)
    return canvas


def contact(progress):
    canvas, draw = base_scene("CONTACT", 8, progress)
    draw.text((64, 165), "LET'S BUILD", font=FONTS["heading"], fill=CREAM)
    draw.text((64, 238), "SOMETHING USEFUL.", font=FONTS["heading"], fill=RED)
    draw_paragraph(draw, "Open to learning, collaboration, and new opportunities.", (68, 353), FONTS["body"], MUTED, 890)
    draw.rectangle((64, 463, 760, 548), fill=(13, 13, 13), outline=(59, 56, 48), width=2)
    draw.rectangle((64, 463, 71, 548), fill=RED)
    draw.text((94, 490), "CONTACT", font=FONTS["label"], fill=MUTED)
    draw.text((260, 481), "mdmahadih673@gmail.com", font=FONTS["subhead"], fill=CREAM)
    draw.text((68, 585), "GITHUB  /  LINKEDIN  /  PORTFOLIO", font=FONTS["label"], fill=MUTED)
    photo = image_fit(ASSETS / "mahadi-hero-cutout.png", (400, 500), crop=False)
    canvas.paste(photo, (837, 171 - int(progress * 18)), photo)
    return canvas


scenes = [
    (4.2, hero),
    (3.7, story),
    (3.5, skills),
    *((3.35, lambda progress, item=item, number=idx + 4: project_scene(item, number, progress)) for idx, item in enumerate(PROJECTS)),
    (3.8, contact),
]


def ease(value):
    value = max(0.0, min(1.0, value))
    return value * value * (3 - 2 * value)


def render_scene(renderer, local_progress):
    progress = ease(local_progress)
    image = renderer(progress)
    # Subtle editorial push-in gives every still a little life.
    scale = 1.0 + 0.008 * progress
    new_size = (round(WIDTH * scale), round(HEIGHT * scale))
    image = image.resize(new_size, Image.Resampling.LANCZOS)
    x = (new_size[0] - WIDTH) // 2
    y = (new_size[1] - HEIGHT) // 2
    return image.crop((x, y, x + WIDTH, y + HEIGHT))


def main():
    scene_frames = [round(duration * FPS) for duration, _ in scenes]
    transition_frames = 12
    total_frames = sum(scene_frames)
    writer = cv2.VideoWriter(str(OUTPUT), cv2.VideoWriter_fourcc(*"mp4v"), FPS, (WIDTH, HEIGHT))
    if not writer.isOpened():
        raise RuntimeError("Could not initialize MP4 video encoder")

    previous = None
    try:
        for scene_index, ((_, renderer), frame_count) in enumerate(zip(scenes, scene_frames)):
            for frame_index in range(frame_count):
                progress = frame_index / max(1, frame_count - 1)
                image = render_scene(renderer, progress)
                if previous is not None and frame_index < transition_frames:
                    blend = (frame_index + 1) / (transition_frames + 1)
                    image = Image.blend(previous, image, blend)
                rgb = np.asarray(image, dtype=np.uint8)
                writer.write(cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR))
            previous = render_scene(renderer, 1.0)
        print(f"Rendered {total_frames} frames at {FPS} fps: {OUTPUT}")
    finally:
        writer.release()


if __name__ == "__main__":
    main()
