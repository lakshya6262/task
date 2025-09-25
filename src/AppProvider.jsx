import React, { createContext, useState, useEffect } from 'react';


export const ApiContext = createContext();

export const AppProvider = ({ children }) => {
    
    const [data, setdata] = useState([]);
    const [loading, setloading] = useState(true);
    const [currentIndex,setCurrentIndex] = useState(0);
    
    const API_URL = `https://jsonplaceholder.typicode.com/posts`;

    useEffect(() => {
        const fetchdata = async () => {
            try {

                await new Promise((resolve) => setTimeout(resolve,1000));

                const res = await fetch(API_URL);
                const json = await res.json();
                setdata(json);
                console.log(data)
            } catch (error) {
                console.error("Error, Data is not fatch", error);
            } finally{
                setloading(false);
            }
        }
        fetchdata();
    }, []);

    const currentdata = data.slice(currentIndex, currentIndex + 6)
    console.log(currentdata + "current index");

    const shownext = () => {
        setCurrentIndex((prev) => {
        if (prev + 6 >= data.length) return 0;
        return prev + 6;
        });
    };

    return (
        <ApiContext.Provider value={{ data, loading, shownext, currentdata }}>
            {children}
        </ApiContext.Provider>
    );
};
