import { LoadingIndicator } from "material/react";
import "../styles/loader.css";

export default function Loader({ visible }) {
    return (
        <div className={`loader ${visible ? "" : "hidden"}`}>
            <LoadingIndicator size={72} contained ariaLabel="Loading" />
        </div>
    );
}
