import React, { useEffect, useRef } from 'react'
import { useGLTF, useAnimations, useFBX } from '@react-three/drei'

const Developer = ({ animationName = 'idle', ...props })  => {
  const group = useRef()

  const { nodes, materials, animations } = useGLTF('/models/animations/developer.glb')

  const { animations: idleAnimation } = useFBX('/models/animations/idle.fbx');
  const { animations: flipAnimation } = useFBX('/models/animations/flip.fbx');
  const { animations: danceAnimation } = useFBX('/models/animations/dance.fbx');
  const { animations: tauntAnimation } = useFBX('/models/animations/taunt.fbx');

  idleAnimation[0].name = 'idle';
  flipAnimation[0].name = 'flip';
  danceAnimation[0].name = 'dance';
  tauntAnimation[0].name = 'taunt';

  const { actions } = useAnimations([idleAnimation[0], flipAnimation[0], danceAnimation[0], tauntAnimation[0]], group);


  useEffect( () => {
    actions[animationName].reset().fadeIn(0.5).play();

    return () => actions[animationName].fadeOut(0.5)
  }, [animationName])

  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Scene">
        <group name="Armature">
          <primitive object={nodes.Hips} />
          <skinnedMesh
            name="avaturn_body"
            geometry={nodes.avaturn_body.geometry}
            material={materials.avaturn_body_material}
            skeleton={nodes.avaturn_body.skeleton}
          />
          <skinnedMesh
            name="avaturn_hair_0"
            geometry={nodes.avaturn_hair_0.geometry}
            material={materials.avaturn_hair_0_material}
            skeleton={nodes.avaturn_hair_0.skeleton}
          />
          <skinnedMesh
            name="avaturn_shoes_0"
            geometry={nodes.avaturn_shoes_0.geometry}
            material={materials.avaturn_shoes_0_material}
            skeleton={nodes.avaturn_shoes_0.skeleton}
          />
          <skinnedMesh
            name="avaturn_look_0"
            geometry={nodes.avaturn_look_0.geometry}
            material={materials.avaturn_look_0_material}
            skeleton={nodes.avaturn_look_0.skeleton}
          />
          <skinnedMesh
            name="avaturn_look_1"
            geometry={nodes.avaturn_look_1.geometry}
            material={materials.avaturn_look_1_material}
            skeleton={nodes.avaturn_look_1.skeleton}
          />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/models/animations/developer.glb')

export default Developer;