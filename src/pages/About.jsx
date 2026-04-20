import React from 'react';
import cl from './About.module.css'; // Создадим этот файл стилей

function About() {
  return (
    <div className={cl.aboutWrapper}>
      <div className={cl.aboutContent}>
        <div className={cl.textBlock}>
          <h1 className={cl.mainTitle}>О проекте (если это кому-то нужно)</h1>
          
          <p className={cl.philosophicalText}>
            Этот сайт сделан от людей и для людей. Ну, или типа того.
          </p>
          
          <blockquote className={cl.quote}>
            «Есть ли в этом смысл? Вряд ли... Полезен ли он? Уж точно нет. 
            Я чему-то научился? Возможно... Могу сказать только одно, потраченного времени точно не жаль.
            Хотя кого я обманываю...».
          </blockquote>
          
          <p className={cl.subText}>
            Просто система мониторинга инцидентов. Просто фиолетовый неон. Просто Арья на загрузке. Не ищите глубины там, где её нет.
          </p>
        </div>

        <div className={cl.imageContainer}>
          <img 
            src="https://kinotv.ru/upload/setka-editor/b4a/vux4ssovyfuk4adm7tctw8nqv872p8f0.jpg" 
            alt="Уэнсдэй Аддамс одобряет" 
            className={cl.wednesdayImage}
          />
          <div className={cl.imageCaption}>Твоё лицо, когда кто-то ищет смысл жизни в db.json</div>
        </div>
      </div>
    </div>
  );
}

export default About;