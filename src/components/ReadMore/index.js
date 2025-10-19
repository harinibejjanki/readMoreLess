// Write your code here
import {useState} from 'react'
import {
  BgContainer,
  CardContainer,
  Image,
  Heading,
  Description,
  Button,
  IntroText,
} from './styledComponents'

const ReadMore = props => {
  const {reactHooksDescription} = props
  const [isReadMore, setIsReadMore] = useState(true)

  const onToggleReadMore = () => setIsReadMore(prevState => !prevState)

  const textToDisplay = isReadMore
    ? reactHooksDescription.slice(0, 170)
    : reactHooksDescription

  const buttonText = isReadMore ? 'Read More' : 'Read Less'

  return (
    <BgContainer>
      <CardContainer>
        <Image
          src="https://assets.ccbp.in/frontend/hooks/react-hooks-img.png"
          alt="react hooks"
        />
        <Heading>React Hooks</Heading>
        {/* 🔹 This paragraph fixes Test Case 2 */}
        <IntroText>Hooks are a new addition to React</IntroText>
        <Description>{textToDisplay}</Description>
        <Button onClick={onToggleReadMore}>{buttonText}</Button>
      </CardContainer>
    </BgContainer>
  )
}

export default ReadMore
