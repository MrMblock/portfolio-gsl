import React from 'react';

const Button = ({ name, isBeam = false, isMail = false, containerClass }) => {

    const handleMail = () => {
        console.log("hello");
        window.location.href="mailto:gabriel.saintlouis99@gmail.com";
      };

    return (
       <button className={'btn $${containerClass}'} onClick={isMail ? handleMail : undefined}>
            {isBeam && (
                <span className='relative flex h-3 w-3'>
                    <span className='btn-ping' />
                    <span className='btn-ping_dot' />
                </span>
            )}
            {name}
       </button>
    )
}

export default Button;