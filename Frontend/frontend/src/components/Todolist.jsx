import '../css/todolist.css';
import { useState, useEffect, useRef } from "react";
import axios from "axios";

function Todolist() {

    let [items, setItems] = useState([]);
    let [editId, setEditId] = useState(null);
    let itemRef = useRef();

    let apiurl = "http://127.0.0.1:8000/todo/task/";

    // GET API
    let getitems = () => {
        axios.get(apiurl)
            .then((res) => {
                setItems(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
    };

    useEffect(() => {
        getitems();
    }, []);

    // POST API
    let additem = () => {

        let item = itemRef.current.value.trim();

        if (item === "") {
            alert("Enter a task");
            return;
        }

        axios.post(apiurl, {
            title: item,
            description: item,
            status: "Pending"
        })
        .then((res) => {
            itemRef.current.value = "";
            getitems();
        })
        .catch((err) => {
            console.log(err);
        });
    };

    // Update title
    let updateitem = () => {

        let item = itemRef.current.value.trim();

        if (item === "") {
            alert("Enter a task");
            return;
        }

        axios.patch(apiurl + editId + "/", {
            title: item,
            description: item
        })
        .then((res) => {
            cancelEdit();
            getitems();
        })
        .catch((err) => {
            console.log(err);
        });
    };

    // Pending <-> Completed
    let togglestatus = (it) => {

        axios.patch(apiurl + it.id + "/", {
            status: it.status === "Completed" ? "Pending" : "Completed"
        })
        .then((res) => {
            getitems();
        })
        .catch((err) => {
            console.log(err);
        });
    };

    // Edit task
    let edititem = (it) => {
        itemRef.current.value = it.title;
        setEditId(it.id);
    };

    // Cancel editing
    let cancelEdit = () => {
        itemRef.current.value = "";
        setEditId(null);
    };

    // DELETE API
    let removeitem = (id) => {

        axios.delete(apiurl + id + "/")
        .then((res) => {

            if (editId === id) {
                cancelEdit();
            }

            getitems();
        })
        .catch((err) => {
            console.log(err);
        });
    };

    return (

        <div className="todolist">

            <div className="itementry">

                <input
                    ref={itemRef}
                    type="text"
                    placeholder="Enter your task"
                />

                {editId === null ? (

                    <button onClick={additem}>
                        Add
                    </button>

                ) : (

                    <>
                        <button onClick={updateitem}>
                            Update
                        </button>

                        <button onClick={cancelEdit}>
                            Cancel
                        </button>
                    </>

                )}

            </div>

            <div className="itemdisplay">

                {items.map((it) => (

                    <div className="item" key={it.id}>

                        <div className="taskdetails">

                            <p>{it.title}</p>

                            <small>
                                Status: {it.status}
                            </small>

                        </div>

                        <div className="taskbuttons">

                            <button
                                className="statusbtn"
                                onClick={() => togglestatus(it)}
                            >
                                {it.status === "Completed" ? "Undo" : "Complete"}
                            </button>

                            <button
                                className="editbtn"
                                onClick={() => edititem(it)}
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => removeitem(it.id)}
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Todolist;
