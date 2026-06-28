import {useState} from 'react';
function Ratings()
{
    const [ratcnt,setRating]=useState(0);
    const [hover,setHover]=useState(0);

    let arr=new Array(5).fill(0);

    return (
        <div className="A">
            {
                arr.map((i,index)=>
                {
                    return (
                        <span className={(hover===0 && index<ratcnt) || index < hover ? "applycolor" : "uncolor"} 
                            key={index}
                            onClick={()=>setRating(index+1)}
                            onMouseEnter={()=>setHover(index+1)}
                            onMouseLeave={()=>setHover(0)}
                        >
                            &#9733;
                        </span>
                    );
                })
            }
        </div>
    );
}
export default Ratings;