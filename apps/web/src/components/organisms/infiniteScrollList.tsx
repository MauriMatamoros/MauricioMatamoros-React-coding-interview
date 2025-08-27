import { Box } from "@mui/material";
import InfiniteScroll from "react-infinite-scroller";
import InlineEdit, { InlineEditProps } from "@components/molecules/InlineEdit";
import React, { useState } from "react";
import { ContactCard } from "@components/molecules";

export interface IInfiniteScrollListProps<T> {
  items: T[];
  hasMore: boolean;
  loadMore(): void;
  loading: boolean;
  ListContainer?: React.ComponentType<{ children: React.ReactNode }>;
  scrollProps?: Pick<
    InfiniteScroll["props"],
    "element" | "loader" | "getScrollParent"
  >;
}

export function InfiniteScrollList<T>(props: IInfiniteScrollListProps<T>) {
  const {
    items,
    hasMore,
    loadMore,
    ListContainer = Box,
    loading,
    scrollProps,
  } = props;

  function fetchMore() {
    if (!loading && hasMore) {
      loadMore();
    }
  }

  const [formDate, setFormData] = useState<InlineEditProps>({
    name: "",
    email: "",
  });

  const [editMode, setEditMode] = useState<boolean>(false);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
    setEditMode(true)
    } else if (e.key === "Escape") {
      setEditMode(false);
    }

  return (
    <InfiniteScroll
      hasMore={hasMore}
      loadMore={fetchMore}
      useWindow={false}
      threshold={10}
      {...scrollProps}
    >
      <ListContainer>
        {items.map((item: Pick<IContact, "name" | "email">) => {
          if (editMode) {
            return <InlineEdit {...item} onClick={() => setEditMode(true)} onKeyPress={handleKeyPress}/>;
          } else {
            return <ContactCard key={item.id} person={item} />;
          }
        })}
      </ListContainer>
    </InfiniteScroll>
  );
}
