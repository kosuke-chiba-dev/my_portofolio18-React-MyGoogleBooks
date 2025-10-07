import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import ja from "date-fns/locale/ja";
import { format } from "date-fns";

/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const buttonStyled = css`
  padding: 8px 12px;
  color: #fff;
  border-radius: 8px;
  transition: opacity ease 0.3s;
  &:hover {
    opacity: 0.6;
  }
`;

const BookEdit = ({ books, setBooks, htmlToPlainText }) => {
  const params = useParams();
  const item = books.find((book) => {
    return book.id === parseInt(params.id, 10);
  });

  const initialDate =
    item.readDate instanceof Date
      ? item.readDate
      : item.readDate
      ? new Date(item.readDate)
      : null;

  const [date, setDate] = useState(initialDate);
  const [memo, setMemo] = useState(item.memo);
  const navigate = useNavigate();

  const updateBookInfo = (bookId) => {
    const newItems = books.filter((book) => {
      if (book.id === bookId) {
        const formattedDate = date
          ? format(date, "yyyy/MM/dd", { locale: ja })
          : null;
        book.readDate = formattedDate;
        book.memo = memo;
        return book;
      } else {
        return book;
      }
    });
    setBooks(newItems);
    navigate(`/books/local/${bookId}`);
  };

  return (
    <>
      <div
        className="item"
        css={css`
          display: flex;
          gap: 20px;
          min-height: 186px;
          padding: 8px 12px;
        `}
      >
        <div
          className="item_img"
          css={css`
            flex-shrink: 0;
            width: 200px;
          `}
        >
          {item.image ? (
            <img
              src={item.image}
              alt={item.title}
              css={css`
                width: 100%;
                border: 1px solid #eee;
                border-radius: 8px;
              `}
            />
          ) : (
            <div
              css={css`
                width: 100%;
                min-width: 130px;
                aspect-ratio: 3/4;
                border: 1px dashed #ccc;
                border-radius: 8px;
                display: grid;
                place-items: center;
                color: #888;
              `}
            >
              No Image
            </div>
          )}
        </div>
        <div
          className="item_textArea"
          css={css`
            flex-grow: 1;
            position: relative;
          `}
        >
          <h2
            className="item_title"
            css={css`
              font-weight: bold;
              font-size: 20px;
              margin-bottom: 10px;
            `}
          >
            {item.title}
          </h2>
          {item.authors?.length > 0 && (
            <p
              css={css`
                margin: 0 0 12px;
                color: #555;
              `}
            >
              {item.authors.join(" / ")}
            </p>
          )}
          {item.description ? (
            <p
              className="item_description"
              css={css`
                font-size: 14px;
                margin-bottom: 16px;
                white-space: pre-wrap;
              `}
            >
              {htmlToPlainText(item.description)}
            </p>
          ) : null}

          <div
            css={css`
              display: flex;
              align-items: center;
              gap: 5px;
              margin-bottom: 16px;
            `}
          >
            <span>読んだ日:</span>
            <LocalizationProvider
              dateAdapter={AdapterDateFns}
              adapterLocale={ja}
              dateFormats={{ monthAndYear: "yyyy年 MM月" }}
            >
              <DatePicker
                label="日付"
                maxDate={new Date()}
                value={date}
                onChange={(newDate) => {
                  setDate(newDate);
                }}
              />
            </LocalizationProvider>
          </div>
          <div
            className="review_row"
            css={css`
              display: flex;
              flex-direction: column;
              gap: 5px;
              margin-bottom: 16px;
            `}
          >
            <span>感想:</span>
            <textarea
              css={css`
                width: 100%;
                padding: 8px 12px;
                border-radius: 7px;
                border: 2px solid #ccc;
                resize: vertical;
                overflow-wrap: anywhere;
                word-break: break-word;
              `}
              rows="8"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
            ></textarea>
          </div>
          <div
            className="btn_area"
            css={css`
              display: flex;
              gap: 16px;
            `}
          >
            <Link
              to="/"
              css={[
                buttonStyled,
                css`
                  background-color: red;
                `,
              ]}
            >
              一覧に戻る
            </Link>
            <button
              onClick={() => updateBookInfo(item.id)}
              css={[
                buttonStyled,
                css`
                  background-color: blue;
                `,
              ]}
            >
              保存する
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
export default BookEdit;
