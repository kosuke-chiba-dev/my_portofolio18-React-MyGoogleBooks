import React, { useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const hoverStyled = css`
  transition: opacity ease 0.3s;
  &:hover {
    opacity: 0.6;
  }
`;

const BookIndex = ({ books, setBooks, htmlToPlainText }) => {
  const [statusFilter, setStatusFilter] = useState("all"); 
  const toggleRead = (id) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isRead: !b.isRead } : b))
    );
  };
const filtered = books.filter((b) => {
  if (statusFilter === "unread") return !b.isRead;
  if (statusFilter === "read") return b.isRead;
  return true;
});


const toNum = (x) => (typeof x === "number" ? x : Number(x));

const shown = filtered
  .slice() 
  .sort((a, b) => (toNum(b.id) || 0) - (toNum(a.id) || 0));
  return (
    <>
      <div
        className="inner"
        css={css`
          padding: 0 14px;
        `}
      >
        <div
          css={css`
            display: flex;
            gap: 8px;
            align-items: center;
            margin: 10px 0 16px;
          `}
        >
          <span>表示:</span>
          <button
            onClick={() => setStatusFilter("all")}
            css={css`
              ${hoverStyled}
            `}
          >
            {statusFilter === "all" ? "● " : "○ "}すべて
          </button>
          <button
            onClick={() => setStatusFilter("unread")}
            css={css`
              ${hoverStyled}
            `}
          >
            {statusFilter === "unread" ? "● " : "○ "}未読
          </button>
          <button
            onClick={() => setStatusFilter("read")}
            css={css`
              ${hoverStyled}
            `}
          >
            {statusFilter === "read" ? "● " : "○ "}読了
          </button>
        </div>
        {" "}
        <h2
          className="index_title"
          css={css`
            font-size: 25px;
            font-weight: bold;
          `}
        >
           お気に入り本一覧: 全{books.length}件（表示: {shown.length}件）
        </h2>
        <div
          className="items"
          css={css`
            display: flex;
            flex-direction: column;
            gap: 20px;
            margin-top: 20px;
          `}
        >
          {shown.map((item) => (
            <Link to={`/books/local/${item.id}`}>
              <div
                className="item"
                css={css`
                  cursor: pointer;
                  display: flex;
                  gap: 10px;
                  min-height: 186px;
                  border: 1px solid #ddd;
                  border-radius: 8px;
                  padding: 8px 12px;
                   &:hover {
                    box-shadow: 0 0 0 3px rgba(0, 0, 255, 0.1) inset;
                  }
                `}
              >
                <div
                  className="item_img"
                  css={css`
                    flex-shrink: 0;
                    max-width: 50%;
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
                      margin-bottom: 6px;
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
                        white-space: pre-wrap;
                        margin-bottom: 12px;
                      `}
                    >
                      {item.description.length > 40
                        ? `${htmlToPlainText(item.description).slice(0, 40)}...`
                        : htmlToPlainText(item.description).slice(0, 40)}
                    </p>
                  ) : null}

                  {item.price ? (
                    <p
                      className="item_price"
                      css={css`
                        font-size: 14px;
                      `}
                    >
                      販売価格: {item.price}円
                    </p>
                  ) : (
                    <p className="item_price" css={css`font-size: 14px;`}>販売価格: 不明</p>
                  )}
                <div css={css`position:absolute; right:8px; bottom:8px; display:flex; align-items: center; gap:8px;`}>
                    <span css={css`font-size:12px; color:${item.isRead ? "green" : "orange"};`}>
                      {item.isRead ? "読了" : "未読"}
                    </span>
                    <button
                      onClick={(e)=>{ e.preventDefault(); e.stopPropagation(); toggleRead(item.id); }}
                      css={css`
                        font-size:12px; padding:4px 8px; border-radius:6px; border:1px solid #ccc;
                        background:#f8f8f8; ${hoverStyled.styles}
                      `}
                    >
                      {item.isRead ? "未読に戻す" : "読了にする"}
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};
export default BookIndex;
