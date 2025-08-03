// Style your elements here
import styled from 'styled-components'

export const ReadMoreContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #1e293b;
  padding: 20px;
`

export const ReadMoreCard = styled.div`
  background-color: #ffffff;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 600px;
  text-align: center;

  @media screen and (max-width: 768px) {
    padding: 24px;
    max-width: 350px;
  }
`

export const ReadMoreHeading = styled.h1`
  color: #334155;
  font-family: 'Roboto';
  font-size: 32px;
  font-weight: 500;
  margin-top: 0;
  margin-bottom: 24px;

  @media screen and (max-width: 768px) {
    font-size: 28px;
    margin-bottom: 20px;
  }
`

export const ReadMoreImage = styled.img`
  width: 200px;
  height: 150px;
  margin-bottom: 24px;
  border-radius: 8px;

  @media screen and (max-width: 768px) {
    width: 150px;
    height: 112px;
    margin-bottom: 20px;
  }
`

export const ReadMoreDescription = styled.p`
  color: #334155;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.6;
  margin-bottom: 24px;
  margin-top: 0;
  text-align: left;

  @media screen and (max-width: 768px) {
    font-size: 14px;
    margin-bottom: 20px;
  }
`

export const ReadMoreButton = styled.button`
  background-color: #1f81ff;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #1e6ad8;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(31, 129, 255, 0.3);
  }

  @media screen and (max-width: 768px) {
    padding: 10px 20px;
    font-size: 14px;
  }
`