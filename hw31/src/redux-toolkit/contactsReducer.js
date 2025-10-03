import { createReducer } from "@reduxjs/toolkit";
import { ADDCONTACT , REMOVECONTACT , TOGGLECONTACT , EDITCONTACT , FILTERCONTACT } from "./types";
const initalContacts = {
    contacts: JSON.parse(localStorage.getItem("contacts")) || [
        { id: "1", name: "Marta", number:"0985710403", surname: "Mostovyk", birthday: "18.02.2009", city: "Tatariv", isOld: false }
    ],
    filteredContacts:[],
    filter:""
}
export const contactsReducer = createReducer(initalContacts, (builder) => {
    builder
    .addCase(ADDCONTACT, (state, action) => {
        return {
            ...state,
            contacts: [...state.contacts, action.payload]
        }
    })
    .addCase(REMOVECONTACT, (state, action) => {
        return {
            ...state,
            contacts: state.contacts.filter(contact => contact.id !== action.payload)
        }
    })
     .addCase(TOGGLECONTACT , (state, action) => {
  state.contacts = state.contacts.map(contact =>
    contact.id === action.payload
      ? { ...contact, isOld: !contact.isOld }
      : contact
      
  )
})
    .addCase(EDITCONTACT , (state , action) => {
     return{
        ...state,
        contacts:state.contacts.map((contact) => 
           contact.id === action.payload.id ? {...contact , ...action.payload.changes} : contact
         )
     }
    })
    .addCase(FILTERCONTACT , (state,action) => {
    state.filter = action.payload.toLowerCase()
  
})
})