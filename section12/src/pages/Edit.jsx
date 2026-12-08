import { useParams, useNavigate} from "react-router-dom";
import Header from "../components/Header";
import Button from "../components/Button";
import Editor from "../components/Editor";
import { useContext, useEffect, useState } from "react";
import { DiaryDispatchContext, DiaryStateContext } from "../App";

const Edit = () => {
  const params = useParams();
  const nav = useNavigate();
  const {onDelete} = useContext(DiaryDispatchContext);
  const data = useContext(DiaryStateContext);
  const [currentDiaryItem, setCurDiaryItem] = useState();

  useEffect(()=>{
    const currentDiaryItem = data.find(
      (item) => String(item.id) === String(params.id)
    );

    if (!currentDiaryItem) {
      window.alert("존재하지 않는 일기입니다.");
      nav("/", {replace: true});
    }

    setCurDiaryItem(currentDiaryItem);
  },[params.id, ])

  const onClickDelete = () => {
    if (
      window.confirm("진짜 일기 삭제?")
    ) {
      onDelete(params.id);
      nav("/", {replace: true});
    }
  };


  return(
    <div>
      <Header 
      title = {"일기 수정하기"}
      leftChild={<Button onClick={() => nav(-1)} text={"< 뒤로 가기"}/>}
      rightChild={<Button onClick={onClickDelete} text={"삭제하기"} type={"NEGATIVE"} />}
      />
      <Editor initData={currentDiaryItem}/>
    </div>
  );
};

export default Edit;
