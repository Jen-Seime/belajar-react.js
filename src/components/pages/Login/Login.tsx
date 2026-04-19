import type { FormEvent } from "react"


const Login = () => {

    const handleSubmit = async (event: FormEvent) => {
        event?.preventDefault();
        const form = event?.target as HTMLFormElement;

        const payload = {
            email : form.email.value,
            password : form.password.value
        };

        // fetch("https://wpu-cafe.vercel.app/api/auth/login", {
        //     method : "POST",
        //     headers : {
        //         "Content-Type" : "application/json"
        //     },
        //     body : JSON.stringify(payload)
        // })

        const response = await fetch("https://wpu-cafe.vercel.app/api/auth/login", {
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify(payload)
        })

        const data = await response.json();

        console.log(data);
    }

    return (
        <div>

            <h1 className="text-4xl font-bold">Login</h1>
            <form onSubmit={handleSubmit}>
                <input name="email" className="border border-gray-200 rounded-lg p-2" type="text" placeholder="Username" />
                <input name="password" className="border border-gray-200 rounded-lg p-2" type="password" placeholder="Password" />
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">Login</button>
            </form>
        </div>
    )
}

export default Login