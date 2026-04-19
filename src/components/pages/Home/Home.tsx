import { useEffect, useState } from "react"
import Button from "../../ui/Button/Button"
import { useQuery } from "@tanstack/react-query";

const Makanan = [
        {
            id: 1,
            name: "Nasi Goreng",
            price: 20000,
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
        },
        {
            id: 2,
            name: "Mie Goreng",
            price: 15000,
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
        },
        {
            id: 3,
            name: "Ayam Goreng",
            price: 25000,
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
        }
    ]


const Home = () => {

    const [darkMode, setDarkMode] = useState(false);

    const [search, setSearch] = useState("");

    // const [menu, setMenu] = useState([]); 
    // const [loading, setLoading] = useState(true);


    interface Menu {
        id: number;
        name: string;
        price: number;
        image_url: string;
    }

   

    useEffect(() => {
        document.documentElement.classList.toggle("dark", darkMode);
    }, [darkMode]);


    
    // useEffect(() => {
    //     setLoading(true);
    //     fetch("https://wpu-cafe.vercel.app/api/menu")
    //     .then((res) => res.json())
    //     .then((result) => {
    //         setMenu(result.data);
    //         setLoading(false);
    //     })
    //     .catch((err) => {
    //         console.error(err);
    //         setLoading(false);
    //     })
    // },[])

    // console.log(menu);

    const {data, isLoading, isError} = useQuery({
        queryKey: ["menu"],
        queryFn: async () => await fetch("https://wpu-cafe.vercel.app/api/menu").then((res) => res.json()),
    })

    console.log(data?.data)

    
    return ( 
        <div className="max-w-7xl mx-auto px-4 py-12 min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-500">
            <div className="text-center mb-16">
                <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-400 mb-4">
                    Selamat Datang di WebCafe
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Nikmati cita rasa kopi premium dan hidangan lezat yang diolah dengan bahan-bahan pilihan.
                </p>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                <div className="relative w-full md:w-96">
                    <input 
                        onChange={(e) => setSearch(e.target.value)} 
                        className="w-full pl-12 pr-4 py-4 border-none bg-white dark:bg-gray-900 rounded-2xl shadow-sm focus:ring-2 focus:ring-amber-400 outline-none transition-all dark:text-white" 
                        type="text" 
                        placeholder="Cari menu favoritmu..." 
                    />
                    <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                
                <Button 
                    onClick={() => setDarkMode(!darkMode)}
                    
                >
                    {darkMode ? (
                        <>
                            <span>☀️</span> Light Mode
                        </>
                    ) : (
                        <>
                            <span>🌙</span> Dark Mode
                        </>
                    )}
                </Button>
            </div>
            {/* <div className="grid grid-cols-3 gap-4 dark:bg-amber-400">
                {Makanan.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())).map((item) => (
                    <div className="border border-gray-200 rounded-lg p-4" key={item.id}>
                        <img className="w-full h-48 object-cover" src={item.image} alt={item.name} />
                        <p className="text-lg font-bold">{item.name}</p>
                        <p className="text-lg font-bold">{item.price}</p>
                        <Button>Tambah</Button>
                    </div>
                ))}
            </div> */}

            {isError ? (
                <div className="text-center">
                    <p className="text-red-500">Terjadi kesalahan saat memuat data</p>
                </div>
            ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
                {isLoading ? (
                    Array.from({ length: 6 }).map((_, index) => (
                        <div className="border border-gray-100 dark:border-gray-800 rounded-2xl p-5 shadow-sm" key={index}>
                            <div className="w-full h-56 animate-shimmer rounded-xl mb-5"></div>
                            <div className="h-7 animate-shimmer rounded-md w-3/4 mb-3"></div>
                            <div className="h-6 animate-shimmer rounded-md w-1/4 mb-6"></div>
                            <div className="h-12 animate-shimmer rounded-xl w-full"></div>
                        </div>
                    ))
                ) : (
                    data?.data.map((item:Menu) => (
                        <div className="group border border-gray-100 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white dark:bg-gray-900" key={item.id}>
                            <div className="overflow-hidden rounded-xl mb-5">
                                <img className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-500" src={item.image_url} alt={item.name} />
                            </div>
                            <h3 className="text-xl font-bold mb-1 text-gray-800 dark:text-gray-100">{item.name}</h3>
                            <p className="text-lg font-semibold text-amber-600 dark:text-amber-500 mb-6">
                                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(item.price)}
                            </p>
                            <Button >
                                Tambah ke Keranjang
                            </Button>
                        </div>
                    ))
                )}


            </div>
            )}
            
        </div>
        
    )
}

export default Home