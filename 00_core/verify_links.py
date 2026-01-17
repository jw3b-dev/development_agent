import os
import re
import glob

def verify_links():
    base_dir = '/home/agilegypsy/code/projects/jw3b.dev_website/development_agent/02_blueprint_v1'
    files = glob.glob(os.path.join(base_dir, '*.md'))
    
    print(f"Scanning {len(files)} blueprint files for broken links...\n")
    
    errors = 0
    checked = 0
    
    for file_path in files:
        with open(file_path, 'r') as f:
            content = f.read()
            
        # Extract markdown links: [text](path)
        # We ignore http/https links
        links = re.findall(r'\[.*?\]\((.*?)\)', content)
        
        for link in links:
            if link.startswith('http') or link.startswith('#'):
                continue
                
            checked += 1
            
            # Resolve relative path
            # The link is relative to the Markdown file location
            file_dir = os.path.dirname(file_path)
            # Handle anchor tags like file.md#section (strip #...)
            clean_link = link.split('#')[0]
            
            if not clean_link:
                continue
                
            resolution_path = os.path.normpath(os.path.join(file_dir, clean_link))
            
            if not os.path.exists(resolution_path):
                print(f"[FAIL] {os.path.basename(file_path)} -> {link}")
                print(f"       Resolved to: {resolution_path}")
                errors += 1
            else:
                # Optional: Print verbose success
                # print(f"[OK] {link}")
                pass

    print(f"\nVerification Complete.")
    print(f"Checked: {checked} links")
    print(f"Errors:  {errors}")
    
    if errors == 0:
        print("RESULT: SUCCESS (All links valid)")
    else:
        print("RESULT: FAILURE (Broken links found)")

if __name__ == "__main__":
    verify_links()
