import { useDispatch } from "react-redux"
import { RemoveContact , ToggleContact , EditContact } from "../redux-toolkit/action"
import { RandomColor } from "../utils/RandomColor"
import styled from "styled-components"
const ContainerList = styled.ul`
width:800px;
height:auto;
display:flex;
flex-direction:column;
flex-wrap:wrap;
border-radius:25px;
gap:10px;
margin:auto;
border:0.3cm ridge ${RandomColor()};
background-color:${RandomColor()};
padding-bottom:20px;
padding-top:20px;
`
export const ContactsList = ({contacts}) => {
const dispatch = useDispatch()
    return(
        <ContainerList>
            {contacts.map((contact) => (
             <li style={{textDecoration : contact.isOld ? "line-through" : "none"}}>
                <label>
                    isOld:
                <input type="checkbox" onChange={() =>dispatch(ToggleContact(contact.id))}/>
                </label>
                <p>{contact.name}</p>
                <p>{contact.number}</p>
                <p>{contact.surname}</p>
                <p>{contact.birthday}</p>
                <p>{contact.city}</p>
                <button onClick={() => dispatch(RemoveContact(contact.id))}>Delete</button>
                <input type="text" placeholder="Edit" onChange={(e) => dispatch(EditContact({id:contact.id , name:e.target.name}))}/>
             </li>
            ))}
        </ContainerList>
    )
}