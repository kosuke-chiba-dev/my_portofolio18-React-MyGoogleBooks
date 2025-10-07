import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import ModeEditIcon from "@mui/icons-material/ModeEdit";

/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const hoverStyled = css`
  transition: opacity ease 0.3s;
  &:hover {
    opacity: 0.6;
  }
`;

const buttonStyled = css`
  padding: 8px 12px;
  color: #fff;
  border-radius: 8px;
  transition: opacity ease 0.3s;
  &:hover {
    opacity: 0.6;
  }
`;

const BookShow = ({ books, setBooks, htmlToPlainText }) => {
  const params = useParams();
  const navigate = useNavigate();

  
  const targetId = Number(params.id);
  const item = books.find((book) => Number(book.id) === targetId);

  
  const [date, setDate] = useState(() => {
    if (!item) return null;
    const rd = item.readDate;
    return rd instanceof Date ? rd : rd ? new Date(rd) : null;
  });
  const [memo, setMemo] = useState(() => item?.memo ?? "");

  
  if (!item) {
    return (
      <div css={css`padding: 16px;`}>
        <p css={css`margin-bottom: 12px;`}>該当する本が見つかりませんでした。</p>
        <Link to="/" css={[buttonStyled, css`background-color: #333; text-decoration: none; display: inline-block; `]}>
          お気に入り本一覧に戻る
        </Link>
      </div>
    );
  }

  const deleteFromListById = (id) => {
    const newList = books.filter((book) => Number(book.id) !== Number(id));
    setBooks(newList);
    navigate("/");
  };

  const toggleRead = () => {
    setBooks((prev) =>
      prev.map((b) => (Number(b.id) === Number(item.id) ? { ...b, isRead: !b.isRead } : b))
    );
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

          {item.price ? (
            <p
              className="item_price"
              css={css`
                font-size: 14px;
                margin-bottom: 16px;
              `}
            >
              販売価格: {item.price}円
            </p>
          ) : (
            <p className="item_price" css={css`font-size: 14px; margin-bottom: 16px;`}>販売価格: 不明</p>
          )}

          <div css={css`margin-bottom: 16px; font-size: 14px;`}>
            <div css={css`margin-bottom: 6px;`}>
              <span>読んだ日: {item.readDate ? item.readDate : "—"}</span>
            </div>
            <span>
              ステータス:{" "}
              <b css={css`color: ${item.isRead ? "green" : "orange"};`}>
                {item.isRead ? "読了" : "未読"}
              </b>
            </span>
            <button
              onClick={toggleRead}
              css={css`
                margin-left: 8px;
                font-size: 12px;
                padding: 4px 8px;
                border-radius: 6px;
                border: 1px solid #ccc;
                background: #f8f8f8;
                ${hoverStyled}
              `}
            >
              {item.isRead ? "未読に戻す" : "読了にする"}
            </button>
          </div>

          <div
            className="review_row"
            css={css`
              display: flex;
              gap: 5px;
              margin-bottom: 16px;
            `}
          >
            <span css={css`font-size: 14px;`}>感想:</span>
            {item.memo ? (
              <p
                css={css`
                  white-space: pre-wrap;
                  margin: 0;
                  font-size: 14px;
                `}
              >
                {item.memo}
              </p>
            ) : (
              <p
                css={css`
                  margin: 0;
                  color: #666;
                  font-size: 14px;
                `}
              >
                未記入
              </p>
            )}
          </div>

          <button
            className="btn_edit"
            onClick={() => navigate(`/books/local/${item.id}/edit`)}
            css={[
              hoverStyled,
              css`
                width: 50px;
                height: 50px;
                border-radius: 50%;
                background-color: blue;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 16px;
              `,
            ]}
            aria-label="編集ページへ"
            title="編集ページへ"
          >
            <ModeEditIcon css={css`fill: #fff;`} />
          </button>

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
                css`background-color: red; text-decoration: none;`,
              ]}
            >
              一覧に戻る
            </Link>
            <button
              onClick={() => deleteFromListById(item.id)}
              css={[
                buttonStyled,
                css`background-color: blue;`,
              ]}
            >
              削除する
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookShow;

