'use client'
import { createContext, Dispatch, SetStateAction, useContext, useMemo, useState } from "react";

type setDataStream = {
    dataStream:any[];
    setDataStream:Dispatch<SetStateAction<any[]>>
}
const dataStreamContext = createContext<setDataStream | null>(null)


export function DataStreamProvider({children}:{children:React.ReactNode}){
    const [dataStream,setDataStream] = useState<any[]>([])
    const value = useMemo(()=>({dataStream,setDataStream}),[dataStream])
    return (
        <dataStreamContext.Provider value={value}>
            {children}
        </dataStreamContext.Provider>  
    )
}
export function useDataStream(){
    const context = useContext(dataStreamContext)
    if(!context){
        throw new Error('useDataStream must be used within a DataStreamProvider')
    }
    return context
}