import "../styles/loader.css";

import { LoadingIndicator } from "material/react";

export default function Loader({ visible }) {
    return (
        <div className={`loader ${visible ? "" : "hidden"}`}>
            <LoadingIndicator size={72} contained ariaLabel="Loading" />
        </div>
    );
}
