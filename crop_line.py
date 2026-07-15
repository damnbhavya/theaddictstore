import numpy as np
from PIL import Image

def remove_stray_line(image_path):
    print(f"Processing {image_path}...")
    img = Image.open(image_path).convert("RGBA")
    data = np.array(img)
    alpha = data[:, :, 3]
    
    # Find columns with at least some opacity to avoid noise
    opaque_cols = np.where(np.max(alpha, axis=0) > 20)[0]
    
    if len(opaque_cols) == 0:
        print("Image is entirely transparent.")
        return
        
    start_col = opaque_cols[0]
    # Look for a gap from the left side
    for i in range(1, len(opaque_cols)):
        # If there is a gap of more than 3 transparent pixels between opaque columns
        if opaque_cols[i] - opaque_cols[i-1] > 3:
            # If the remaining part is substantial (more than 50px wide)
            if len(opaque_cols) - i > 50:
                start_col = opaque_cols[i]
                print(f"Found a gap of {opaque_cols[i] - opaque_cols[i-1]} pixels. Cropping line. Main image starts at column {start_col}")
                break
                
    # If no gap was found but user explicitly said there's a line, it might be connected or very close.
    if start_col == opaque_cols[0]:
        print("No gap found. Force-cropping 20 pixels from the left edge to remove the line.")
        start_col = start_col + 20
        
    end_col = opaque_cols[-1]
    
    opaque_rows = np.where(np.max(alpha, axis=1) > 20)[0]
    start_row = opaque_rows[0]
    end_row = opaque_rows[-1]
    
    bbox = (int(start_col), int(start_row), int(end_col + 1), int(end_row + 1))
    print(f"New bounding box: {bbox}")
    
    cropped = img.crop(bbox)
    cropped.save(image_path)
    print("Saved cropped image.")

if __name__ == "__main__":
    remove_stray_line(r"d:\Bhavya\projects\theaddictstore\public\denim patch.png")
