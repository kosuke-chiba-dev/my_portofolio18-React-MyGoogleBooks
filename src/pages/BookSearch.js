import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useNavigate, Link } from "react-router-dom";
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const itemsStyled = css`
  display: grid;
  gap: 15px;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  margin-top: 25px;
`;

const addBtn = css`
  border-radius: 50%;
  width: 50px;
  aspect-ratio: 1 / 1;
  position: relative;
  background-color: blue;
  display: block;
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

const hoverStyled = css`
  transition: opacity ease 0.3s;
  &:hover {
    opacity: 0.6;
  }
`;

const BookSearch = ({
  books,
  setBooks,
  htmlToPlainText,
  searchKeyword,
  setSearchKeyword,
  searchResult,
  setSearchResult,
}) => {
  const navigate = useNavigate();
  const keywordRef = useRef("");

  const [searchParams, setSearchParams] = useSearchParams();
  const PAGE_SIZE = 20;
  const pageParam = Number(searchParams.get("page")) || 1;
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const qFromUrl = searchParams.get("q");
    const val = qFromUrl ?? searchKeyword ?? "";
    if (keywordRef.current) keywordRef.current.value = val;
  }, [searchKeyword, searchParams]);

  const addBook = (item) => {
    const newId = books.length !== 0 ? books.slice(-1)[0].id + 1 : 1;
    const newBook = {
      id: newId,
      googleId: item.googleId,
      title: item.title,
      authors: item.authors,
      description: item.description,
      image: item.image,
      price: item.price,
      readDate: "",
      memo: "",
      isRead: false,
    };
    setBooks((prev) => [...prev, newBook]);
    navigate("/");
  };

  const search = async () => {
    const kw = keywordRef.current?.value?.trim() ?? "";
    if (!kw) return;

    setSearchKeyword(kw);
    setSearchParams({ q: kw, page: "1" });

    const WANT = 100; 
    const STEP = 40;
    let startIndex = 0;
    let allItems = [];
    setLoading(true);
    try {
      while (allItems.length < WANT) {
        const max = Math.min(STEP, WANT - allItems.length);
        const url = new URL("https://www.googleapis.com/books/v1/volumes");
        url.searchParams.set("q", `intitle:${kw}`);
        url.searchParams.set("maxResults", String(max));
        url.searchParams.set("startIndex", String(startIndex));

        const res = await fetch(url);
        const data = await res.json();
        const items = data?.items ?? [];
        allItems = allItems.concat(items);

        if (items.length < max) break;
        startIndex += items.length;
      }

      const newList = allItems.map((book) => {
        const id = book.id;
        const v = book.volumeInfo ?? {};
        const s = book.saleInfo ?? {};
        return {
          googleId: id,
          title: v.title ?? "",
          authors: v.authors ?? [],
          image: v.imageLinks?.thumbnail ?? "",
          description: v.description ?? "",
          price: s?.retailPrice?.amount ?? "",
        };
      });

      setSearchResult(newList);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.max(1, Math.ceil(searchResult.length / PAGE_SIZE));
  const start = (pageParam - 1) * PAGE_SIZE;
  const shown = searchResult.slice(start, start + PAGE_SIZE);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pageParam]);

  return (
    <>
      <div className="inner" css={css`padding: 0 14px;`}>
        <div
          css={css`
            display: flex;
            gap: 15px;
            max-width: 800px;
            margin-left: auto;
            margin-right: auto;
          `}
        >
          <input
            type="text"
            ref={keywordRef}
            defaultValue={searchKeyword}
            css={css`
              width: 100%;
              padding: 8px 12px;
              border-radius: 7px;
              border: 2px solid #ccc;
            `}
            placeholder="検索ワード"
            onKeyDown={(e) => e.key === "Enter" && search()}
          />
          <button
            onClick={search}
            css={css`
              flex-shrink: 0;
              padding: 8px 10px;
              border-radius: 10px;
              border: 1px solid #ccc;
              transition: background-color ease 0.3s, color ease 0.3s;
              &:hover {
                background-color: blue;
                color: #fff;
              }
            `}
          >
            検索する
          </button>
        </div>

        {loading && <p css={css`padding:12px;`}>取得中...</p>}

        
        {!loading &&
          (searchParams.get("q") || searchKeyword)?.trim() &&
          searchResult.length === 0 && (
            <p
              css={css`
                padding: 12px;
                color: #666;
              `}
            >
              該当する書籍が見つかりませんでした。
            </p>
          )}

        <div className="items" css={itemsStyled}>
          {shown.map((item) => {
            const isAdded = books.some((b) => b.googleId === item.googleId);
            return (
              <Link
                key={item.googleId}
                to={`/books/google/${item.googleId}`}
                className="item"
                css={css`
                  display: flex;
                  gap: 10px;
                  min-height: 186px;
                  border: 1px solid #ddd;
                  border-radius: 8px;
                  padding: 8px 12px;
                  text-decoration: none;
                  color: inherit;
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
                        margin-bottom: 16px;
                        white-space: pre-wrap;
                      `}
                    >
                      {htmlToPlainText(item.description).slice(0, 40)}...
                    </p>
                  ) : null}

                  {item.price ? (
                    <p className="item_price" css={css`font-size: 14px;`}>
                      販売価格: {item.price}円
                    </p>
                  ) : (
                    <p className="item_price" css={css`font-size: 14px;`}>販売価格: 不明</p>
                  )}

                  {!isAdded ? (
                    <button
                      css={addBtn}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        addBook(item);
                      }}
                    />
                  ) : (
                    <span
                      css={css`
                        position: absolute;
                        right: 8px;
                        bottom: 8px;
                        font-size: 12px;
                        color: red;
                      `}
                    >
                      追加済み
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        {!!searchResult.length && (
          <div
            css={css`
              display: flex;
              gap: 8px;
              align-items: center;
              justify-content: center;
              margin: 20px 0 40px;
              flex-wrap: wrap;
            `}
          >
            <button
              css={hoverStyled}
              disabled={pageParam === 1}
              onClick={() => setSearchParams({ q: searchParams.get("q") || "", page: "1" })}
            >
              « 最初
            </button>
            <button
              css={hoverStyled}
              disabled={pageParam === 1}
              onClick={() =>
                setSearchParams({
                  q: searchParams.get("q") || "",
                  page: String(Math.max(1, pageParam - 1)),
                })
              }
            >
              ‹ 前へ
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => setSearchParams({ q: searchParams.get("q") || "", page: String(n) })}
                css={[
                  hoverStyled,
                  css`
                    min-width: 36px;
                    height: 32px;
                    text-align: center;
                    border-radius: 6px;
                    border: 1px solid #ccc;
                    padding: 0 8px;
                    ${n === pageParam ? "background: #000; color:#fff;" : "background:#fff;"}
                  `,
                ]}
              >
                {n}
              </button>
            ))}
            <button
              css={hoverStyled}
              disabled={pageParam === totalPages}
              onClick={() =>
                setSearchParams({
                  q: searchParams.get("q") || "",
                  page: String(Math.min(totalPages, pageParam + 1)),
                })
              }
            >
              次へ ›
            </button>
            <button
              css={hoverStyled}
              disabled={pageParam === totalPages}
              onClick={() =>
                setSearchParams({ q: searchParams.get("q") || "", page: String(totalPages) })
              }
            >
              最後 »
            </button>
            <span css={css`margin-left:8px; font-size:12px; color:#666;`}>
              {searchResult.length}件 / {totalPages}ページ（{PAGE_SIZE}件/ページ）
            </span>
          </div>
        )}
      </div>
    </>
  );
};

export default BookSearch;

