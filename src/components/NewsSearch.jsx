'use client';
import { useState } from "react";

export default function NewsSearch(){
    const [value, setValue] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [articles, setArticles] = useState([]);

    async function fetchData(input){
        setLoading(true);
        setError('');
        setArticles([]);

        try{
            const resp = await fetch(`https://newsapi.org/v2/everything?q=${input}&apiKey=8955e46f6768407c98e606c0829d883a`);
            if (!resp.ok){
                throw new Error('Error:' + resp.status);
            }
            const data = await resp.json();
            if (data.totalResults === 0){
                throw new Error('Error: No News Found For That Keyword!!!');
            }
            setArticles(data.articles.slice(0,12));

        }catch(err){
            setError(err.message);
        }finally{
            setLoading(false);
        }
    }

    function handleSubmit(e){
        e.preventDefault();
        const input = value.trim();
        if (!input){
            setError('Please Enter a Search Keyword...');
        }
        fetchData(input);
    }

    return (
        <div>
            <form onSubmit={handleSubmit} style={{textAlign:'center', margin:'8px'}}>
                <input type="text" value={value} onChange={(e) => setValue(e.target.value)} placeholder='Type Something Here...'/>
                <button type="submit" style={{marginLeft:'4px'}}>Search</button>
            </form>
            {loading && <p style={{textAlign:'center'}}>Loading Data...</p>}
            {error && <p style={{textAlign:'center'}}>{error}</p>}
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'10px', width:'100%'}}>
                {
                    articles.map((article,i) => (
                        <div key={i} style={{border:'1px solid black', padding:'8px'}}>
                            <h3>{article.title}</h3>
                            <h5>Source: {article.source.name}</h5>
                            {article.urlToImage ? <img src={article.urlToImage} alt='Article Image' style={{maxWidth:'100%'}}/> : <p>No Image Available...</p>}
                            <p>{article.description}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}