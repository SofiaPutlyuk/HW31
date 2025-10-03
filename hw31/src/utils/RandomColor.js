import styled from "styled-components"
export const RandomColor = () => {
    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)
    return (`rgb(${r} , ${g} , ${b})`)
}
export const Title = styled.h1`
    font-size:36px;
    font-family: cursive;
    text-align:center;
`