import "./App.css";
import { useEffect, useReducer, useRef, createContext } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Diary from "./pages/Diary";
import New from "./pages/New";
import Edit from "./pages/Edit";
import Notfound from "./pages/Notfound";

const mockData = [
  {
    id: 1,
    createdDate: new Date(2026, 10, 25).getTime(),
    emotionId: 1,
    content: "1번 일기 내용",
  },
  {
    id: 2,
    createdDate: new Date(2026, 10, 24).getTime(),
    emotionId: 2,
    content: "2번 일기 내용",
  },
  {
    id: 3,
    createdDate: new Date(2026, 10, 23).getTime(),
    emotionId: 3,
    content: "3번 일기 내용",
  },
  {
    id: 4,
    createdDate: new Date(2026, 10, 22).getTime(),
    emotionId: 4,
    content: "4번 일기 내용",
  },
  {
    id: 5,
    createdDate: new Date(2026, 11, 24).getTime(),
    emotionId: 5,
    content: "5번 일기 내용",
  },
];

function reducer(state, action) {
  switch (action.type) {
    case "CREATE":
      return [action.data, ...state];
    case "UPDATE":
      return state.map((item) =>
        String(item.id) === String(action.data.id)
          ? action.data
          : item
      );
    case "DELETE":
      return state.filter(
        (item) => String(item.id) !== String(action.id)
      );
    default:
      return state;
  }
}

export const DiaryStateContext = createContext();
export const DiaryDispatchContext = createContext();

const DIARY_STORAGE_KEY = "diary";

const getInitialData = () => {
  const storedData = localStorage.getItem(DIARY_STORAGE_KEY);

  if (!storedData) {
    return mockData;
  }

  try {
    const parsedData = JSON.parse(storedData);
    return Array.isArray(parsedData) ? parsedData : mockData;
  } catch {
    return mockData;
  }
};

function App() {
  const [data, dispatch] = useReducer(reducer, null, getInitialData);
  const idRef = useRef(
    data.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) + 1
  );

  useEffect(() => {
    localStorage.setItem(DIARY_STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  // 새로운 일기 추가
  const onCreate = (createdDate, emotionId, content) => {
    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current++,
        createdDate,
        emotionId,
        content,
      },
    });
  };

  // 기존 일기 수정
  const onUpdate = (id, createdDate, emotionId, content) => {
    dispatch({
      type: "UPDATE",
      data: {
        id,
        createdDate,
        emotionId,
        content,
      },
    });
  };

  // 기존 일기 삭제
  const onDelete = (id) => {
    dispatch({
      type: "DELETE",
      id,
    });
  };

  return (
    <>
      <DiaryStateContext.Provider value={data}>
        <DiaryDispatchContext.Provider
          value={{
            onCreate,
            onUpdate,
            onDelete,
          }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new" element={<New />} />
            <Route path="/diary/:id" element={<Diary />} />
            <Route path="/edit/:id" element={<Edit />} />
            <Route path="*" element={<Notfound />} />
          </Routes>
        </DiaryDispatchContext.Provider>
      </DiaryStateContext.Provider>
    </>
  );
}

export default App;
