import {saveSession} from "./storage.js";
const API = "http://localhost:3000";

export async function login(email, password) {
    const res = await fetch(`${API}/users?email=${email}&password=${password}`);
    const data = await res.json();

    if (!data.length) {
        Swal.fire({
            title: "ACCESS DENIED ❌",
            text: "Reason: incorrect credentials",
            icon: "error",
            timer: 2000,
            showConfirmButton: false
        });
    }
    saveSession(data[0]);
    location.hash = "./dashboard";
}

