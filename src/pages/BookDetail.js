import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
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

const BookDetail = ({ books, setBooks, htmlToPlainText }) => {
  const { googleId } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [status, setStatus] = useState("loading"); 


  const isAdded = useMemo(
    () => books.some((b) => b.googleId === googleId),
    [books, googleId]
  );

  
  const addBtn = css`
    border-radius: 50%;
    width: 50px;
    aspect-ratio: 1 / 1;
    position: relative;
    background-color: blue;
    display: inline-block;
    margin-top: 16px;
    transition: opacity ease 0.3s;
    &:hover {
      opacity: 0.6;
    }
    &::before {
      content: "";
      width: 15px;
      height: 2px;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(90deg);
      background-color: #fff;
    }
    &::after {
      content: "";
      width: 15px;
      height: 2px;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background-color: #fff;
    }
  `;

  
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setStatus("loading");
        const res = await fetch(
          `https://www.googleapis.com/books/v1/volumes/${googleId}`
        );
        if (!res.ok) throw new Error("failed to fetch");
        const data = await res.json();
        if (!active) return;

        const v = data?.volumeInfo ?? {};
        const s = data?.saleInfo ?? {};
        setBook({
          googleId: data?.id ?? googleId,
          title: v?.title ?? "",
          authors: v?.authors ?? [],
          image: v?.imageLinks?.thumbnail ?? "",
          description: v?.description ?? "",
          price:
            s?.retailPrice?.amount && s?.retailPrice?.currencyCode === "JPY"
              ? s.retailPrice.amount
              : s?.retailPrice?.amount ?? null,
        });
        setStatus("done");
      } catch (e) {
        console.error(e);
        setStatus("error");
      }
    })();
    return () => {
      active = false;
    };
  }, [googleId]);

  const addBook = () => {
    if (!setBooks || !book) return;
    const newId =
      books.length !== 0 ? (books[books.length - 1].id ?? books.length) + 1 : 1;
    const newBook = {
      id: newId,
      googleId: book.googleId,
      title: book.title,
      authors: book.authors,
      description: book.description,
      image: book.image,
      price: book.price,
      readDate: "",
      memo: "",
      isRead: false,
    };
    setBooks((prev) => [...prev, newBook]);
    navigate("/");
  };

  if (status === "loading") {
    return <p css={css`padding: 16px;`}>取得中...</p>;
  }

  if (status === "error" || !book) {
    return (
      <div css={css`padding: 16px;`}>
        <p css={css`margin-bottom: 12px;`}>該当する本が見つかりませんでした。</p>
        <Link to="/search" css={[buttonStyled, css`background-color: #333; text-decoration: none; display: inline-block; `]}>
          検索ページに戻る
        </Link>
      </div>
    );
  }

  return (
    <div
      css={css`
        margin: 20px auto;
        padding: 16px;
      `}
    >
      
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
          {book.image ? (
            <img
              src={book.image}
              alt={book.title}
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
          <h1
            css={css`
              font-size: 28px;
              font-weight: 700;
              margin: 0 0 8px;
              line-height: 1.3;
            `}
          >
            {book.title}
          </h1>

          {book.authors?.length > 0 && (
            <p
              css={css`
                margin: 0 0 12px;
                color: #555;
              `}
            >
              {book.authors.join(" / ")}
            </p>
          )}

          {book.description ? (
            <p
              className="item_description"
              css={css`
                font-size: 14px;
                margin-bottom: 16px;
                white-space: pre-wrap;
              `}
            >
              {htmlToPlainText(book.description)}
            </p>
          ) : null}

          <p
            css={css`
              margin-top: 12px;
              font-size: 14px;
            `}
          >
            販売価格: {book.price ? `${book.price}円` : "不明"}
          </p>

          
          {!isAdded ? (
            <button css={addBtn} onClick={addBook} />
          ) : (
            <span
              css={css`
                display: inline-block;
                margin-top: 12px;
                font-size: 12px;
                color: red;
              `}
            >
              追加済み
            </span>
          )}
        </div>
      </div>

      <div
        css={css`
          margin-top: 16px;
          display: flex;
          gap: 16px;
        `}
      >
        <button
          onClick={() => navigate(-1)}
          css={[buttonStyled, css`background-color: red;`]}
        >
          ← 戻る
        </button>
      </div>
    </div>
  );
};

export default BookDetail;
