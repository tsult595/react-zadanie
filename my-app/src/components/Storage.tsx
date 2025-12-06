// // import { CarWrapper , Cards , CardLeft, CardRight , Images , Title , Scrollbar , Button } from "./components/Button"
// import Image from "./assets/react.svg"  

// import styled from 'styled-components';

// export const CardWrapper = styled.div`
//     width: 100%;
//     border: 1px solid black;
//     background-color: yellow;
//     padding: 20px;
//     display: flex;
//     flex-direction: row;  
//     overflow-x: scroll;
//     margin 0 auto;
//     gap: 20px;
//     & > div {
//       flex-shrink: 0;
//     }
// `;

// export const Card = styled.div`
//   width: 500px;
//   height: 290px;
//   border-radius: 12px;
//   overflow: hidden;
//   background-color: lightgray;
//   display: flex;
//   flex-direction: row;
//   &:hover {
//     box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
//     transition: box-shadow 0.3s ease-in-out;
//     transform: translateY(-5px);
//   }
// `;

// export const CardLeft = styled.div`
//   width: 50%;
//   height: 100%;
//   background-color: lightblue;

//   `;

// export const CardRight = styled.div`
//   width: 50%;
//   height: 100%;
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   justify-content: center;
//   `;

// export const Images = styled.div`
//   width: 100%;
//   height: 100%;
//   overflow: hidden;
//   border-radius: 12px 0 0 12px; // если хочешь скругление только слева
// `;

// export const Img = styled.img`
//   width: 100%;
//   height: 100%;
//   object-fit: cover;

// `;

// export const Title = styled.h1`
//     font-size: 24px;
//     font-weight: bold;
//     margin-bottom: 16px; 
// `;
 
// const Rarity = {
//   COMMON: "common",
//   RARE: "rare",
//   EPIC: "epic",
//   LEGENDARY: "legendary"
// } as const;

// type Rarity = typeof Rarity[keyof typeof Rarity];


// export const Button = styled.button`
//     padding: 10px 20px;
//     color: white;
//     &[data-background=${Rarity.COMMON}] {
//       background-color: gray;
//     }
//     &[data-background=${Rarity.RARE}] {
//       background-color: blue;
//     }
//     &[data-background=${Rarity.EPIC}] {
//       background-color: purple;
//     }
//     &[data-background=${Rarity.LEGENDARY}] {
//       background-color: orange;
//     }
      
// `;

// const char = [
//   { name: "Astra", rarity: Rarity.COMMON, avatar: Image },
//   { name: "Borin", rarity: Rarity.RARE, avatar:  Image },
//   { name: "Cyra", rarity: Rarity.EPIC, avatar:  Image },
//   { name: "Cyra", rarity: Rarity.LEGENDARY, avatar:  Image },
//   { name: "Cyra", rarity: Rarity.COMMON, avatar:  Image },
//   { name: "Cyra", rarity: Rarity.COMMON, avatar:  Image },

// ];

// const App = () => {
 
//   return (
  
//       // <Scrollbar>
//       <CardWrapper>
//         {char.map((item, index) => (
//           <Card key={index}>
//             <CardLeft>
//             <Images>
//             <Img src={item.avatar} alt={item.name} />
//            </Images>
//            </CardLeft>
//             {/* imageBorder - imageContainer */}
//             <CardRight>
//               <Title>{item.name}</Title>
//               <p>Rarity: {item.rarity}</p>
        
//               <Button data-background={item.rarity}>
//                {item.rarity.toUpperCase()}
//               </Button>
//             </CardRight>
//             {/* CardContent */}
//           </Card>
//         ))}
      
//       </CardWrapper>
//       // </Scrollbar>
//   )
// }

// export default App
        