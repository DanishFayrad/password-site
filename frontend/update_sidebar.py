import os
import re

frontend_dir = r'c:\Users\DELL\Desktop\password-full\frontend'
sidebar_html = '''    <div class="sidebar" id="sidebar">
        <div class="logo">
            <div class="logo-icon">
                <img src="images/iCON (2).png">
            </div>
            <span>Password Manager</span>
        </div>

        <ul class="menu">
            <li class="active">
                <a href="home_screen1.html">
                    <img src="images/3 lines.png"> My Items
                </a>
            </li>

            <li>
                <a href="add items.html">
                    <img src="images/Vector (15).png"> Add Items
                </a>
            </li>

            <li>
                <a href="login_page.html">
                    <img src="images/Vector (16).png"> Login
                </a>
            </li>

            <li>
                <a href="credit_card.html">
                    <img src="images/Group (1).png"> Credit Card
                </a>
            </li>

            <li>
                <a href="secure_notes.html">
                    <img src="images/icon-park-solid_notes.png"> Secure Notes
                </a>
            </li>

            <li>
                <a href="identity.html">
                    <img src="images/Vector (17).png"> Identity
                </a>
            </li>
        </ul>

        <ul class="menu second">
            <li>
                <a href="favourites.html">
                    <img src="images/Vector (18).png"> Favorites
                </a>
            </li>

            <li>
                <a href="settings.html">
                    <img src="images/Setting Icon.png"> Settings
                </a>
            </li>
        </ul>

        <ul class="menu second">
            <li><img src="images/PRO ICON.png"> Premium Plans</li>
            <li><img src="images/Vector (19).png"> Terms and Condition</li>
            <li><img src="images/Vector (20).png"> Privacy Policy</li>
        </ul>

        <div class="sidebar-card">
            <div>Password Safety<br>Made Simple</div>
            <button>Pro</button>
            <img src="images/Group.png" class="card-img">
        </div>
    </div>'''

for filename in os.listdir(frontend_dir):
    if not filename.endswith('.html'):
        continue
    if filename in ['settings.html', 'index.html', 'welcome.html', 'Master-password.html', 'unlock.html']:
        continue
        
    filepath = os.path.join(frontend_dir, filename)
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Inject CSS
    if 'css/sidebar.css' not in content:
        content = content.replace('</head>', '  <link rel="stylesheet" href="css/sidebar.css">\n</head>')
        
    # Find sidebar
    sidebar_start = content.find('<div class="sidebar"')
    if sidebar_start != -1:
        # Find the matching closing div
        div_count = 0
        i = sidebar_start
        while i < len(content):
            if content[i:i+4] == '<div':
                div_count += 1
            elif content[i:i+5] == '</div':
                div_count -= 1
                if div_count == 0:
                    break
            i += 1
        
        sidebar_end = i + 6
        old_sidebar = content[sidebar_start:sidebar_end]
        
        # Determine which menu item should be active based on filename
        active_class = 'class="active"'
        new_sidebar = sidebar_html
        
        # Remove default active from My Items
        new_sidebar = new_sidebar.replace('<li class="active">', '<li>')
        
        # Set active based on file
        if 'home_screen1.html' in filename:
            new_sidebar = new_sidebar.replace('<li>\n                <a href="home_screen1.html">', '<li class="active">\n                <a href="home_screen1.html">')
        elif 'add items' in filename:
            new_sidebar = new_sidebar.replace('<li>\n                <a href="add items.html">', '<li class="active">\n                <a href="add items.html">')
        elif 'login' in filename:
            new_sidebar = new_sidebar.replace('<li>\n                <a href="login_page.html">', '<li class="active">\n                <a href="login_page.html">')
        elif 'credit_card' in filename:
            new_sidebar = new_sidebar.replace('<li>\n                <a href="credit_card.html">', '<li class="active">\n                <a href="credit_card.html">')
        elif 'secure_notes' in filename:
            new_sidebar = new_sidebar.replace('<li>\n                <a href="secure_notes.html">', '<li class="active">\n                <a href="secure_notes.html">')
        elif 'identity' in filename:
            new_sidebar = new_sidebar.replace('<li>\n                <a href="identity.html">', '<li class="active">\n                <a href="identity.html">')
        elif 'favourites' in filename:
            new_sidebar = new_sidebar.replace('<li>\n                <a href="favourites.html">', '<li class="active">\n                <a href="favourites.html">')
            
        content = content[:sidebar_start] + new_sidebar + content[sidebar_end:]
        
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filename}")

