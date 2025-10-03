import { createSlice } from "@reduxjs/toolkit";
import { ADDCONTACT , REMOVECONTACT , TOGGLECONTACT , EDITCONTACT , FILTERCONTACT } from "./types";
const contactsSlice = createSlice({
    name:"contacts app",
    initialState:{
           contacts: JSON.parse(localStorage.getItem("contacts")) || [
        { id: "1", name: "Marta", number:"0985710403", surname: "Mostovyk", birthday: "18.02.2009", city: "Tatariv", isOld: false }
    ],
    filteredContacts:[],
    filter:""
    },
    reducers:{
    [ADDCONTACT]: (state , action) => {
      return{
        ...state ,
       contacts: [...state.contacts , action.payload]
      }
    },
    [REMOVECONTACT] : (state , action) => {
      return {
        ...state,
        contacts:state.contacts.filter(contact => contact.id !== action.payload)
      }
    },
    [TOGGLECONTACT]:(state , action) => {
        const findContact = state.contacts.find(contact => contact.id === action.payload)
        if(findContact){
            findContact.isOld=!findContact.isOld
        }
    },
    [EDITCONTACT] : (state , action) => {
        return{
       ...state,
        contacts:state.contacts.map((contact) => 
           contact.id === action.payload.id ? {...contact , ...action.payload.changes} : contact
         )
        }
    },
    [FILTERCONTACT] : (state , action) => {
    state.filter = action.payload.toLowerCase()
    state.filteredContacts = state.contacts.filter(contact =>
        contact.name.toLowerCase().includes(state.filter)
    );
    }
    }
})
export const  {ADDCONTACT , REMOVECONTACT , TOGGLECONTACT ,EDITCONTACT , FILTERCONTACT} = contactsSlice.actions
export default contactsSlice.reducer