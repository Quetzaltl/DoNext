# 📋 DoNext

A beautifully crafted, Notion-inspired to-do list application that helps you organize, prioritize, and accomplish your tasks with elegant simplicity and powerful functionality.

![DoNext Demo](https://img.shields.io/badge/Status-Active-brightgreen) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 📝 Smart Task Management
- **Create & Edit Tasks** - Rich task creation with titles, descriptions, and metadata
- **Priority Levels** - High, Medium, Low priority with visual indicators
- **Categories** - Organize tasks by Personal, Work, Health, Learning, and more
- **Due Dates** - Set deadlines with smart date formatting (Today, Tomorrow, etc.)
- **Completion Tracking** - Mark tasks complete with satisfying checkboxes

### 🎯 Advanced Filtering & Organization
- **Status Filters** - View All, Pending, Completed, Overdue, or Due Today
- **Smart Search** - Find tasks by title, description, or category
- **Multiple Sort Options** - Sort by date, priority, title, or creation time
- **Overdue Detection** - Automatic highlighting of overdue tasks
- **Real-time Stats** - Live dashboard showing task completion metrics

### 🎨 Notion-Inspired Design
- **Clean Interface** - Minimalist design with thoughtful typography
- **Smooth Animations** - Subtle hover effects and transitions
- **Priority Badges** - Color-coded priority indicators
- **Category Tags** - Visual organization with rounded tags
- **Responsive Layout** - Perfect on desktop, tablet, and mobile

### ⚡ Productivity Features
- **Keyboard Shortcuts** - Ctrl+N to add tasks, Escape to close modals
- **Bulk Operations** - Mark all complete or delete all completed tasks
- **Data Export** - Export your tasks as JSON for backup
- **Local Storage** - All data saved securely in your browser
- **Instant Notifications** - Success feedback for all actions

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or server setup required!

### Getting Started
1. **Download the project files**
```bash
git clone https://github.com/yourusername/donext.git
cd donext
```

2. **Open the application**
   - Simply open `index.html` in your web browser
   - Works completely offline - no internet required!

3. **Start organizing** your life with DoNext

## 📁 Project Structure

```
DoNext/
├── index.html          # Main application structure
├── styles.css          # Notion-inspired styling and animations
├── script.js           # Complete task management functionality
└── README.md          # Project documentation (this file)
```

## 🎯 How to Use DoNext

### Creating Tasks
1. Click the **"+ New Task"** button or press **Ctrl+N**
2. Fill in your task details:
   - **Title** (required) - What needs to be done?
   - **Description** (optional) - Additional context or notes
   - **Category** - Personal, Work, Shopping, Health, etc.
   - **Priority** - High, Medium, or Low
   - **Due Date** (optional) - When should this be completed?
3. Click **"Save Task"** to add it to your list

### Managing Tasks
- **Complete Tasks** - Click the checkbox to mark as done
- **Edit Tasks** - Click the edit (✏️) button to modify details
- **Delete Tasks** - Click the delete (🗑️) button to remove tasks
- **Filter & Search** - Use the controls to find specific tasks

### Staying Organized
- **View Statistics** - Check your completion rates in the stats bar
- **Filter by Status** - Focus on pending, completed, or overdue tasks
- **Sort Intelligently** - Organize by priority, due date, or alphabetically
- **Search Everything** - Find tasks across titles, descriptions, and categories

## 🛠️ Technical Details

### Built With
- **Pure HTML5** - Semantic structure and accessibility
- **Modern CSS3** - Flexbox, Grid, and advanced animations
- **Vanilla JavaScript** - No external dependencies
- **Local Storage API** - Client-side data persistence

### Architecture
- **Class-based Design** - Clean, maintainable JavaScript architecture
- **Event-driven** - Responsive to user interactions
- **State Management** - Centralized task state with reactive updates
- **Responsive Design** - Mobile-first approach with progressive enhancement

### Browser Support
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 🎨 Design Philosophy

DoNext embraces the clean, functional aesthetic of Notion with:
- **Minimalist Interface** - Focus on content, not distractions
- **Thoughtful Typography** - Readable fonts with proper hierarchy
- **Subtle Interactions** - Smooth animations that enhance usability
- **Consistent Spacing** - Harmonious layout with breathing room
- **Color Psychology** - Strategic use of color for priority and status

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + N` | Add new task |
| `Escape` | Close modal/cancel action |

## 📱 Mobile Experience

DoNext provides a seamless mobile experience featuring:
- **Touch-optimized** interface with proper tap targets
- **Responsive layout** that adapts to any screen size
- **Mobile-friendly** forms with appropriate input types
- **Gesture support** for natural mobile interactions
- **Fast performance** with smooth scrolling and animations

## 🔒 Privacy & Data Security

- **Local-only Storage** - Your tasks never leave your device
- **No Analytics** - Zero data collection or tracking
- **Offline Capable** - Works completely without internet
- **Export-friendly** - Easy data backup and migration
- **XSS Protection** - Secure handling of user input

## 🔧 Customization

DoNext is designed to be easily customizable:

### Adding New Categories
Edit the category options in `index.html`:
```html
<select id="taskCategory" class="form-select">
    <option value="your-category">Your Category</option>
</select>
```

### Modifying Colors
Update the CSS custom properties in `styles.css`:
```css
:root {
    --primary-color: #your-color;
    --success-color: #your-green;
}
```

### Extending Functionality
The modular JavaScript architecture makes it easy to add features like:
- Subtasks and task hierarchies
- Time tracking and pomodoro timers
- Team collaboration features
- Advanced analytics and reporting

## 🚧 Future Enhancements

Potential features for upcoming versions:
- [ ] Drag & drop task reordering
- [ ] Recurring task templates
- [ ] Dark mode toggle
- [ ] Multiple project boards
- [ ] Task templates and automation
- [ ] Advanced filtering with multiple criteria
- [ ] Calendar integration
- [ ] Collaboration and sharing
- [ ] Advanced analytics dashboard
- [ ] Custom themes and branding

## 🤝 Contributing

We welcome contributions to make DoNext even better! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Make your changes** with clear, commented code
4. **Test thoroughly** across different browsers and devices
5. **Commit your changes** (`git commit -m 'Add some AmazingFeature'`)
6. **Push to the branch** (`git push origin feature/AmazingFeature`)
7. **Open a Pull Request** with a detailed description

### Contribution Guidelines
- Follow the existing code style and conventions
- Write clear, descriptive commit messages
- Test your changes on multiple browsers
- Update documentation if needed
- Keep the Notion-inspired design aesthetic

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Notion** - For design inspiration and UX patterns
- **Modern CSS** - For enabling beautiful, responsive designs
- **Web Platform** - For providing powerful native APIs

## 👨‍💻 Author

Created with ❤️ for better productivity and task management.

---

### 🌟 Love DoNext?

If DoNext helps you stay organized and productive, please give it a star ⭐ on GitHub and share it with friends who could benefit from better task management!

**Get things done. Do what's next. 📋✨**
