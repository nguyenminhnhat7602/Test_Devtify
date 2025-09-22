import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export function useInfiniteSlice<T>(source: T[] | undefined, pageSize = 20) {
  const [page, setPage] = useState(1);
  const [isAppending, setIsAppending] = useState(false);
  const lockRef = useRef(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Reset khi nguồn đổi
  useEffect(() => setPage(1), [source]);

  // Cắt dữ liệu theo page
  const slice = useMemo(() => {
    if (!source) return [];
    return source.slice(0, page * pageSize);
  }, [source, page, pageSize]);

  const canLoadMore = !!source && slice.length < source.length;

  // Hàm nạp thêm 20 dòng, có hiển thị loading ngắn
  const append = useCallback(() => {
    if (!canLoadMore || lockRef.current) return;
    lockRef.current = true;
    setIsAppending(true);
    // timeout nhỏ để spinner kịp render (UI mượt hơn)
    setTimeout(() => {
      setPage((p) => p + 1);
      setIsAppending(false);
      lockRef.current = false;
    }, 150);
  }, [canLoadMore]);

  // Quan sát sentinel ở đáy để tự nạp thêm
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) append();
        });
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [append]);

  const reset = useCallback(() => setPage(1), []);

  return { slice, canLoadMore, isAppending, sentinelRef, reset };
}
