import "./Editor.css";
import EmotionItem from "./EmotionItem";
import Button from "./Button";
import { useState } from "react";

const EmotionList  = [
    {
        emotionId:1,
        emotionName:"완전 좋음"
    },
    {
        emotionId:2,
        emotionName:"좋음"
    },
    {
        emotionId:3,
        emotionName:"그럭저럭"
    },
    {
        emotionId:4,
        emotionName:"나쁨"
    },
    {
        emotionId:5,
        emotionName:"끔찍함"
    },
]

const getStringDate = ()=>{
    let year = targetDate.gtFullYear();
    let month = tartgetDate.getMonth() + 1;
    let date = targetDate.getDate();

    if(month < 1){
        month = `0${month}`;
    }
    if (date < 10){
        date = `0${date}`;
    }
}

const Editor = ()=>{
    const [input, setInput] = useState({
        createdDate: new Date(),
        emotionId: 3,
        content: "",
    });
    const emotionId = 2;

    return(
        <div className="Editor">
            <section className="data_section">
                <h4>오늘의 날짜</h4>
                <input value={input.createdDate} type="date" />
            </section>
            <section className="emotion_section">
                <h4>오늘의 감정</h4>
                <div className="emotion_list_wrapper">
                    {EmotionList.map((item)=>(
                        <EmotionItem 
                          key={item.emotionId} 
                          {...item}
                        isSelected={item.emotionId === emotionId} />))}
                </div>
            </section>
            <section className="content_section">
                <h4>오늘의 일기</h4>
                <textarea placeholder="오늘은 어땠나요?"/>
            </section>
            <section className="button_section">
                <Button text={"취소하기"}  />
                <Button text={"작성완료"} type={"POSITIVE"}/> 
            </section>
        </div>
    );
};

export default Editor;