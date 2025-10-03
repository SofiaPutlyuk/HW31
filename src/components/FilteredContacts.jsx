import { FilterContact } from "../redux-toolkit/action"
import { useDispatch } from "react-redux"
import styled from "styled-components"
import { RandomColor, Title } from "../utils/RandomColor"
const Form = styled.form`
    width:600px;
    height:500px;
    background-color:${RandomColor()};
    border-radius:20px;
    border:0.4cm solid ${RandomColor()};
    margin:auto;
    display:flex;
    margin-top:20px;
    margin-bottom:20px;
`
const Input = styled.input`
width:300px;
height:30px;
background-color:${RandomColor()};
border:none;
border-radius:10px;
margin:auto;
padding-top:0;
padding-left:20px;

`
export const FilteredContacts = ({ }) => {
    const dispatch = useDispatch()
    return (
        <Form>
            <Title>Filter</Title>
            <Input type="text" placeholder="Filter" name="filter" onChange={(e) => dispatch(FilterContact(e.target.value))} />
        </Form>
    )
}