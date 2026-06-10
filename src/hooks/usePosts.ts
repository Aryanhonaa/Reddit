import { useEffect, useState } from "react";
import { fetchGithubRepos } from "../lib/reddit";



export function usePosts(topic:string) {
    interface Post {
    id: string;
    title: string;
    author: string;
    score: number;
    numComments: number;
    permalink: string;
}

const [state, setState] = useState<{
    posts: Post[];
    status: string;
    error: string | null;
}>({
    posts: [],
    status: 'idle',
    error: null
});
    const fetchData = async()=>{
        try{
            setState({
                posts: [],
                status: 'loading',
                error: null
            });
            const res = await fetchGithubRepos(topic);
            setState({
                posts: res,
                status: 'success',
                error: null
            });
        }catch(err:any){
            setState({
                posts: [],
                status: 'error',
                error: err.message
            });
        }
    }
    useEffect(()=>{
        fetchData();
      
        
        
    },[topic])   

    return { ...state,refresh:fetchData};
}