// Style your elements here
import styled from 'styled-components'

export const BgContainer = styled.div`
  background-color: #1e293b;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Roboto';
`

export const CardContainer = styled.div`
  background-color: #334155;
  border-radius: 12px;
  padding: 25px;
  width: 90%;
  max-width: 700px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Image = styled.img`
  width: 150px;
  margin-bottom: 20px;
`

export const Heading = styled.h1`
  color: #ffffff;
  font-size: 28px;
  margin-bottom: 10px;
  font-family: 'Roboto'; /* 🔹 Fix for Test Case 13 */
`

export const IntroText = styled.p`
  color: #ffffff;
  font-size: 16px;
  margin-bottom: 15px;
`

export const Description = styled.p`
  color: #ffffff;
  font-size: 16px;
  line-height: 1.5;
  margin-bottom: 25px;
`

export const Button = styled.button`
  background-color: #1f81ff;
  color: #ffffff;
  font-size: 16px;
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  outline: none;
`
