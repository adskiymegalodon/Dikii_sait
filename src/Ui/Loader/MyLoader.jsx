import React from 'react';
import cl from './MyLoader.module.css';

const MyLoader = () => {
  return (
    <div className={cl.loaderWrapper}>
      <div className={cl.loaderContent}>
        <img 
          src="https://media1.tenor.com/m/g1-qBKGrbPQAAAAd/arya-stark.gif" 
          alt="Загрузка..." 
          className={cl.loaderGif}
        />
        <p className={cl.loaderText}>Подготавливаем инциденты..</p>
      </div>
    </div>
  );
};

export default MyLoader;