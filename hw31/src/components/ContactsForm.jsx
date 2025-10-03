import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import { AddContact } from "../redux-toolkit/action"
import { nanoid } from "@reduxjs/toolkit"
import { ContactsList } from "./ContactsList"
import { useEffect } from "react"
import { FilteredContacts } from "./FilteredContacts"
import styled from "styled-components"
import { RandomColor , Title } from "../utils/RandomColor"
const Form = styled.form`
    display:flex;
    flex-direction:column;
    gap:20px;
    width:1000px;
    height:auto;
    background-color: ${RandomColor()};
    align-items:center;
    margin:auto;
    padding-top:20px;
    padding-bottom:20px;
    border-radius:25px;
    border:0.5cm solid ${RandomColor()};
`
const Input = styled.input`
    width:300px;
    height:50px;
    border-radius:20px;
    border:none;
    background-color:${RandomColor};
    padding-left:20px;
`
const Button = styled.button`
    width:100px;
    height:30px;
    border:none;
    border-radius:10px;
    background-color:${RandomColor};
`

export const ContactsForm = () => {
    const dispatch = useDispatch()
    const contacts = useSelector(state => state.contacts.contacts)
    const id = nanoid()
    useEffect(() => {
        localStorage.setItem("contacts", JSON.stringify(contacts))
    }, [contacts])
    const filterValue = useSelector(state => state.contacts.filter || "")
    const filteredContacts = contacts.filter(contact => {
        return (
            contact.name?.toLowerCase().includes(filterValue) || contact.surname?.toLowerCase().includes(filterValue) || contact.number?.toLowerCase().includes(filterValue) || contact.city?.toLowerCase().includes(filterValue)
        )
    })
    return (
        <>
            <Form onSubmit={(e) => {
                e.preventDefault()
                const name = e.target.elements.name.value
                const number = e.target.elements.number.value
                const surname = e.target.elements.surname.value
                const birthday = e.target.elements.birthday.value
                const city = e.target.elements.city.value
                dispatch(AddContact(id, name, number, surname, birthday, city))
            }}>
                    <Title>Contacts</Title>
                <Input type="text" name="number" placeholder="Number" />
                <Input type="text" name="name" placeholder="Name" />
                <Input type="text" name="surname" placeholder="Surname" />
                <Input type="text" name="birthday" placeholder="Birthday" />
                <Input type="text" name="city" placeholder="City" />
                <Button>Add</Button>
            </Form>
            <FilteredContacts />
            <ContactsList contacts={filteredContacts} />
        </>
    )
}