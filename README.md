# rickey-chang
## Final Project Enhancement
    - PATH B: Breadth: Implement 2 Easy enhancements

### Enhancement(s) Implemented
- Tost Notifications
- Dark Mode

### Video Demonstration

[Link to video]
- https://youtu.be/g3Oc3-2MCjs

### Features Added
- [Toast Notifications]
    - Replaced browser alerts with toast messages.
    - Implemented "Success" and "Error" notifications for:
        * Login
        * Logout
        * Registration
        * Creating a post
        * Editing a post
        * deleting a post
        * API error handling
    - Toast will show at the bottom-center of the screen.

- [Dark Mode]
    - Added dark/light theme to header
    - Uses localStorage for page reloads
    - Updated styles for index.css and Header.css
    - All pages automatically adapt to selected mode

### Technical Implementation
- Libraries/tools used
    * react-hot-toast --> toast notifications
    * CSS variables --> theme switch
    * localStorage --> dark/light mode
    * updated: App.jsx, Header.jsx, index.css, header.css

- Key challenges solved
    * Wrapped the app in <Toaster /> with custom positioning.
    * Replaced alert() calls with toast.success() and toast.error().
    * Added global theme variables in index.css:
            :root { --bg-color: #1e1e1e; ... }
            .dark { --bg-color: #f2f2f5; ... }
    * Updated Header component to accept:
            <Header theme={theme} toggleTheme={toggleTheme} />

- Main files/components created
    * Created a dark mode toggle button inside the header.
    * Applied theme variables across components.

### New Dependencies
- `react-hot-toast` - A React library used to display toast notifications like success and error. It also replaces the browser alert() calls with user-friendly notifications.

### Setup Instructions
1. Install dependencies: `npm install`
2. Install new dependency: `npm install react-hot-toast`
3. Start the server: `npm run dev`
