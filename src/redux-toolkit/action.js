import { ADDCONTACT , REMOVECONTACT , TOGGLECONTACT , EDITCONTACT , FILTERCONTACT } from "./types"
export const AddContact = (id , number ,name , surname , birthday , city ) => ({
    type:ADDCONTACT,
    payload:{
     id , 
     name , 
     number,
     surname,
     birthday,
     city
    }
})
export const  RemoveContact = (id) => ({
   type:REMOVECONTACT,
   payload:id
})
export const  ToggleContact = (id) => ({
    type:TOGGLECONTACT,
    payload:id
})
export const EditContact = (id , changes) => ({
    type: EDITCONTACT,
    payload:{
        id , changes
    }
})
export const FilterContact = (filter) => ({
      type: FILTERCONTACT,
    payload: filter 
})