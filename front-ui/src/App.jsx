import { BrowserRouter } from "react-router-dom";
import "./App.css";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { ToastContainer } from "react-toastify";
import Router from "./routes";

function App() {
    return (
        <Provider store={store}>
            <ToastContainer
                className="toast-position z-999999"
                position="top-right"
                autoClose={1000}
            />
            <BrowserRouter>
                <Router />
            </BrowserRouter>
        </Provider>
    );
}

export default App;
