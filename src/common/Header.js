/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { Link } from "react-router-dom";


const hoverLinkStyled = css`
  transition: color ease 0.3s;
    border-color ease 0.3s;
  &:hover {
    color: rgba(255, 255, 255, 0.6);
    border-color: #fff;
  }
`;
const Header = () => {
  return (
    <>
      <header
        css={css`
          background-color: blue;
          padding: 10px 15px;
          margin-bottom: 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        `}
      >
        <h1
          css={css`
            font-size: 33px;
            font-weight: bold;
            color: #fff;
          `}
        >
          My Google Books
        </h1>
        <div css={css`display: flex; gap: 16px;`}>
          <Link
            css={[
              hoverLinkStyled,
              css`
              margin-left: auto;
              color: #fff;
              border-bottom: 1px solid transparent;
              `,
            ]}
            to="./"
            >
            お気に入り本
          </Link>
          <Link
            css={[
              hoverLinkStyled,
              css`
              margin-left: auto;
              color: #fff;
              border-bottom: 1px solid transparent;
              `,
            ]}
            to="./search"
            >
            本検索
          </Link>
            </div>
      </header>
    </>
  );
};
export default Header;
