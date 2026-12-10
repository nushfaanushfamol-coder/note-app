// import { useEffect, useState } from "react";
// import "./Box.css"

// export default function Box(){
//     const[title,setTitle]=useState("")
//     const[content,setContent]=useState("")
//     const[color,setColor]=useState("")

    
    
//     const[notelist,setnotelist]=useState([])
    
    
//     function create(){
//         if(title===""){
//             alert("error")
//         }else if(content===""){
//             alert("error")
//         }else if(color===""){
//             alert("error")
//         }else{
//             const newnote={
//                 title:title,
//                 content:content,
//                 color:color
//             }
//             setnotelist([...notelist,newnote])
//         }
        
//         setTitle("")
//         setContent("")
//         setColor("")
//     }


//     useEffect(()=>{
//         alert("note created")
//     },[notelist])

//     const[edit,setEdit]=useState(null)
    
//     function eedit(index){
//         setTitle(notelist[index].title)
//         setContent(notelist[index].content)
//         setColor(notelist[index].color)
//         setEdit(index);
        
//     }
    
//     return(
//         <>
//             <div className="container">
//                 <h1>NOTE APP</h1>
//                 <input 
//                     type="number"
//                     placeholder="ENTER TITLE"
//                     value={title} 
//                     onChange={(e)=>setTitle(e.target.value)}>
//                 </input>
//                 <textarea 
//                     type="text" 
//                     placeholder="ENTER YOUR NOTE"
//                     value={content}
//                     onChange={(e)=>setContent(e.target.value)}
//                     ></textarea>
//                 <select 
//                     value={color}
//                     onChange={(e)=>setColor(e.target.value)}>
//                     <option>colors</option>
//                     <option value="pink">pink</option>
//                     <option value='lavender'>lavender</option>
//                     <option value='yellow'>yellow</option>
//                     <option value='blue'>blue</option>
                    
//                 </select>
//                 <button  
//                     onClick={create}
                    
                    
//                     >create note</button>
//             </div>

//             <div className="notes-container">
//                 {notelist.map((note,index) => (
                    
//                     <div
//                         className="note-box"
//                         key={note.id}
//                         style={{ backgroundColor: note.color }}
//                     >
//                         <h3>{note.title}</h3>
//                         <p>{note.content}</p>

//                         <button onClick={()=>eedit(index)}>EDIT</button>
//                     </div>
//                 ))}
//             </div>
//         </>
//     )
   
// }
import { useState } from "react";
import "./Box.css";

export default function Box() {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [color, setColor] = useState("");

    const [notelist, setNotelist] = useState([]);

    const [edit, setEdit] = useState(null);


    function create() {

        if (title.trim() === "") {
            alert("Please enter title");
            return;
        }

        if (content.trim() === "") {
            alert("Please enter content");
            return;
        }

        if (color === "") {
            alert("Please select color");
            return;
        }

        const newnote = {
            title: title,
            content: content,
            color: color
        };

        if (edit !== null) {

            const updatedNotes = [...notelist];

            updatedNotes[edit] = newnote;

            setNotelist(updatedNotes);

            setEdit(null);

            alert("Note updated successfully");

        } else {

            setNotelist([...notelist, newnote]);

            alert("Note created successfully");
        }

        setTitle("");
        setContent("");
        setColor("");
    }


  
    function eedit(index) {

        setTitle(notelist[index].title);

        setContent(notelist[index].content);

        setColor(notelist[index].color);

        setEdit(index);
    }


  
    function deleteNote(index) {

        const updatedNotes = notelist.filter(
            (note, i) => i !== index
        );

        setNotelist(updatedNotes);

        if (edit === index) {
            setEdit(null);
            setTitle("");
            setContent("");
            setColor("");
        } else if (edit !== null && edit > index) {
            setEdit(edit - 1);
        }
    }


    return (
        <>
            <div className="container">

                <h1>NOTE APP</h1>

                <input
                    type="text"
                    placeholder="ENTER TITLE"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                    placeholder="ENTER YOUR NOTE"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                <select
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                >
                    <option value="">Select Color</option>
                    <option value="pink">Pink</option>
                    <option value="lavender">Lavender</option>
                    <option value="yellow">Yellow</option>
                    <option value="lightblue">Blue</option>
                </select>

                <button onClick={create}>
                    {edit !== null ? "UPDATE NOTE" : "CREATE NOTE"}
                </button>

            </div>


            

            <div className="notes-container">

                {notelist.map((note, index) => (

                    <div
                        className="note-box"
                        key={index}
                        style={{ backgroundColor: note.color }}
                    >

                        <h3>{note.title}</h3>

                        <p>{note.content}</p>

                        <div className="button-group">

                            <button
                                className="edit-btn"
                                onClick={() => eedit(index)}
                            >
                                EDIT
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => deleteNote(index)}
                            >
                                DELETE
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </>
    );
}