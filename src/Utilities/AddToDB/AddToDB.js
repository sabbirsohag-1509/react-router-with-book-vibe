import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
const MySwal = withReactContent(Swal)


const getStoredBook = () =>{
    const storedBookStr = localStorage.getItem('readList');

    if(storedBookStr){
        const storedBookData = JSON.parse(storedBookStr);
        return storedBookData;
    }
    else{
        return [];
    }
}

const addToStoreDB = (id) =>{
    // console.log(id)
    const storedBookData = getStoredBook();
    const stringId = id.toString();
    // console.log(storedBookData)

    if(storedBookData.includes(stringId)){
        console.log('Hello!')
        // alert('This id Already existed')
        Swal.fire({
            icon: "error",
            title: "This Book is already mark as Read!!",
            text: "Something went wrong!",
            footer: '<a href="#">Why do I have this issue?</a>'
            });
        
    }
    else{
        storedBookData.push(stringId)
        const data = JSON.stringify(storedBookData);
        localStorage.setItem('readList',data)
        // alert('Book Mark As Read Successfully!')
        Swal.fire({
                title: "Book Mark As Read Successfully!!",
                text: "Mark as Read button Clicked!",
                icon: "success"
                });
    }
}

export {addToStoreDB, getStoredBook}