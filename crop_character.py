from PIL import Image

def crop_character():
    path = r"d:\Bhavya\projects\theaddictstore\public\character.png"
    img = Image.open(path).convert("RGBA")
    bbox = img.getbbox()
    if bbox:
        print(f"Original size: {img.size}, Bounding box: {bbox}")
        cropped = img.crop(bbox)
        cropped.save(path)
        print("Cropped character.png successfully.")
    else:
        print("Could not find bounding box.")

if __name__ == "__main__":
    crop_character()
