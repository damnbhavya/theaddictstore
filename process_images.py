import cv2
import numpy as np
from PIL import Image

def crop_transparent(image_path):
    print(f"Cropping {image_path}...")
    img = Image.open(image_path).convert("RGBA")
    bbox = img.getbbox()
    if bbox:
        cropped = img.crop(bbox)
        cropped.save(image_path)
        print("Cropped successfully.")
    else:
        print("No bounding box found.")

def deskew_image(image_path):
    print(f"Deskewing {image_path}...")
    img = cv2.imread(image_path, cv2.IMREAD_UNCHANGED)
    
    if img.shape[2] == 4:
        mask = img[:,:,3]
    else:
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        _, mask = cv2.threshold(gray, 1, 255, cv2.THRESH_BINARY)
        
    edges = cv2.Canny(mask, 50, 150, apertureSize=3)
    lines = cv2.HoughLinesP(edges, 1, np.pi/180, 50, minLineLength=50, maxLineGap=20)
    
    angles = []
    if lines is not None:
        for line in lines:
            x1, y1, x2, y2 = line.flatten()[:4]
            # Ensure we always go left-to-right to calculate angle properly
            if x1 > x2:
                x1, y1, x2, y2 = x2, y2, x1, y1
                
            angle = np.degrees(np.arctan2(y2 - y1, x2 - x1))
            # We only care about lines that are relatively horizontal
            if -45 < angle < 45:
                angles.append(angle)
                
    if not angles:
        print("No lines found to determine skew.")
        return
        
    median_angle = np.median(angles)
    print(f"Detected skew angle: {median_angle} degrees")
    
    # PIL rotate: positive is counter-clockwise.
    # If the text is slanted UP (e.g. angle -15), we need to rotate it CW (e.g. rotate by -15).
    # So we just pass the median_angle.
    pil_img = Image.open(image_path).convert("RGBA")
    rotated = pil_img.rotate(median_angle, resample=Image.BICUBIC, expand=True)
    
    # Crop transparent borders again after rotation
    bbox = rotated.getbbox()
    if bbox:
        rotated = rotated.crop(bbox)
        
    rotated.save(image_path)
    print("Deskewed successfully.")

if __name__ == "__main__":
    crop_transparent(r"d:\Bhavya\projects\theaddictstore\public\denim patch.png")
    deskew_image(r"d:\Bhavya\projects\theaddictstore\public\coming soon.png")
