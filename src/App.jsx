import { use, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Card.jsx'
import randomObjects from '../randomObejcts.js'
import randomSettings from '../randomSettings.js'
import randomThemes from '../randomThemes.js'
import { AnimatePresence, motion } from "motion/react"
import React from 'react';
import { useAnimation } from 'motion/react'

import { useRef, useCallback } from 'react';

async function playFinalBounce(controller , position) {
  console.log("Final bounce triggered...");
  /*await controller.start({
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      mass: 2.5,
      restDelta: 0.5
    }
  });*/

   await controller.start(
      {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 + (position * 0.05)}
   
    });

}




  async function loopAnimation (loopIndex, controller, array, setter, oneCycle, max, position){
      loopIndex.current = 0;
  

     while(loopIndex.current < max){

        let index = Math.floor(Math.random() * array.length);
        setter(array[index]);
        await new Promise(resolve => setTimeout(resolve, 75));
        await oneCycle(controller, loopIndex);

      
         loopIndex.current++;

        
         
         
          console.log(loopIndex.current);
               }

               //animateLast.current = true;
               //await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second
               //playFinalBounce(controller);

               // In loopAnimation
           
              playFinalBounce(controller, position);
              
        
           

            

              

                
            

             
         
    
      }
        
          
  


  

   const oneCycle = async (controller, loopIndex) => {

      //index = Math.floor(Math.random() * randomSettings.length);

      //await setSetting(i);

     await controller.set({ y: -150, opacity: 1 });
     await controller.start(
      {
      y: 150,
      opacity: 1,
      transition: { duration: 0.1 + (loopIndex.current * 0.005), ease  : "easeOut"}
   
    });

    
  }

 
function App() {

  let finalAnimationTriggered = useRef(false);

  const loopIndex = useRef(0);
  const loopIndex2 = useRef(0);
  const loopIndex3 = useRef(0);


  const animateLast1 = useRef(false);
  const animateLast2 = useRef(false);
  const animateLast3 = useRef(false);

  /*useEffect(() => {

    playFinalBounce(Settingcontrols);

    console.log("Changed happened");

  }, [animateLast1])
  


   useEffect(() => {

    playFinalBounce(Themecontrols);

  }, [animateLast2])
  

   useEffect(() => {

    playFinalBounce(Objectcontrols);

  }, [animateLast3])*/
  


  const [isFinalBounce, setIsFinalBounce] = useState(false);



  const MotionComponent = motion.create(Card);
  
  const [setting , setSetting] = useState("");

  const custromCallback  = useCallback(
    (newValue) => {setSetting(newValue)} ,[]);

  const [theme , setTheme] = useState("");
  const [object , setObject] = useState("");


  const Settingcontrols = useAnimation();
  const Objectcontrols = useAnimation();
  const Themecontrols = useAnimation();
  


  

    const chooseRandomSetting = async () =>{
      
    
        console.log("starting looop")

   
    


         loopAnimation(loopIndex, Settingcontrols, randomSettings, setSetting, oneCycle, 15, 1);

    

    
    
         console.log(setting);
  

  }

    const chooseRandomTheme = () =>{
      console.log("Theme Slot Clicked")

      

      const index = Math.floor(Math.random() * randomThemes.length);

      loopAnimation(loopIndex2, Themecontrols, randomThemes, setTheme,oneCycle, 15, 5);
      
  }


  const chooseRandomObject = async () =>{
    console.log("Object Slot Clicked")
 

    const index = Math.floor(Math.random() * randomObjects.length);

  
  

      loopAnimation(loopIndex3, Objectcontrols, randomObjects, setObject, oneCycle, 15, 10);




 
    

    

  }


  async function rollButtons(){

    
     chooseRandomSetting();
   
   
 
   // await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second
     chooseRandomTheme();
     
   
    //await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second

     chooseRandomObject();
      

       


   
    
  }

  return (
    <>
    <div>
    
        <MotionComponent
     
      animate={Settingcontrols}

     
      value={isFinalBounce ? finalSetting : setting}

      //exit={{y:-10}}
      >
        
      </MotionComponent>


        <button onClick = {rollButtons}>Roll For Random Setting</button>
     
      </div>
      
     <MotionComponent
     
      animate={Themecontrols}

    
      value={theme}

      >
      
      </MotionComponent>
       <button onClick = {chooseRandomTheme}>Roll For Random Theme</button>

          <MotionComponent
     
      animate={Objectcontrols}

     
      value={object}
      //exit={{y:-10}}
      >
        
      </MotionComponent>
       <button onClick = {chooseRandomObject}>Roll For Random Object</button>
    </>
  )
}

export default App
