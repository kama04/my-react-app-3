# React App: Registration + User Data

A simple React application demonstrating working with controlled and uncontrolled forms, fetching data from a server, and state management.

## 🎯 Key Features

- **Controlled Components** - forms with state management through React
- **Data Fetching** - using `axios` and `useEffect`
- **Uncontrolled Forms** - alternative approach to form handling
- **State Management** - loading / error / success states
- **Data Logging** - output information to browser console

## 🗂️ Project Structure

```
src/
 ├── components/
 │   ├── ControlledForm.jsx      # Controlled registration form
 │   ├── UncontrolledForm.jsx    # Uncontrolled form
 │   └── UserData.jsx            # User data display component
 ├── assets/                     # Static resources
 ├── App.jsx                     # Main component
 ├── App.css                     # Application styles
 ├── main.jsx                    # Entry point
 └── index.css                   # Global styles
```

## ⚙️ Installation

Clone the repository:
```bash
git clone <your-repo-url>
```

Navigate to the project folder:
```bash
cd my-react-app
```

Install dependencies:
```bash
npm install
```

## 🚀 Running the Application

For development:
```bash
npm run dev
```

The application will open in your browser at `http://localhost:5173`

For production build:
```bash
npm run build
```

To preview the built version:
```bash
npm run preview
```

## 📝 Components

### 1. ControlledForm
- **Name**: Controlled registration form
- **Functionality**: 
  - Fields: Name, Username, Email
  - Managed through `useState`
  - Passes data to parent component on submit
- **Advantage**: full control over form state

### 2. UncontrolledForm
- **Name**: Uncontrolled form
- **Functionality**:
  - Form based on DOM elements
  - Uses refs to access values
  - Alternative approach to controlled components
- **Use Case**: simple forms without state management needs

### 3. UserData
- **Name**: User data display component
- **Functionality**:
  - Fetches user data from server via `axios` and `useEffect`
  - Displays user information
  - Handles states: loading, error, success
  - Logs data to browser console

### 4. App
- **Name**: Main component
- **Functionality**:
  - Manages user state
  - Integrates all child components
  - Passes functions and data down the component hierarchy

## 💡 Key Features

- ✅ **React Hooks** - uses `useState`, `useEffect`
- ✅ **Asynchronous Operations** - server data fetching
- ✅ **Error Handling** - managing different states
- ✅ **Bootstrap** - UI styling
- ✅ **Modular Architecture** - easily extendable structure

## 📦 Dependencies

- **React 19** - UI library
- **React DOM 19** - web interface development
- **Axios** - HTTP client for server requests
- **Bootstrap 5** - CSS framework for styling
- **Vite** - modern build tool

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Axios Documentation](https://axios-http.com)
- [Bootstrap Documentation](https://getbootstrap.com)
- [Vite Documentation](https://vitejs.dev)
