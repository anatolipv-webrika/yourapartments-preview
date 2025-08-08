'use client'
import {
  Pagination as PaginationComponent,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { useAppDispatch, useAppSelector } from '@/hooks/redux-hooks'
import { setBlogCurrentPage } from '@/store/features/blogFilters'
import { cn } from '@/utilities/ui'
import { useSearchParams } from 'next/navigation'
import React from 'react'
import { buttonVariants } from '../ui/button'

export const Pagination: React.FC<{
  className?: string
}> = (props) => {
  const dispatch = useAppDispatch()
  const searchParams = useSearchParams()
  const locationId = searchParams.get('locationId')

  const page = useAppSelector((state) => Number(state.blogFilters.currentPage))
  const totalPagesState = useAppSelector((state) => state.blogFilters.totalDocs)
  const totalPages = Math.ceil(totalPagesState / 10)

  const { className } = props
  const hasNextPage = page < totalPages
  const hasPrevPage = page > 1

  const hasExtraPrevPages = page - 1 > 1
  const hasExtraNextPages = page + 1 < totalPages

  return (
    <div className={cn('my-12', className)}>
      <PaginationComponent>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              disabled={!hasPrevPage}
              href={
                !!locationId
                  ? `/blog/page/${page - 1}?locationId=${locationId}`
                  : `/blog/page/${page - 1}`
              }
              onClick={() => {
                if (hasPrevPage) dispatch(setBlogCurrentPage(page - 1))
              }}
              className={`${!hasPrevPage ? 'pointer-events-none' : ''}`}
            />
          </PaginationItem>

          {hasExtraPrevPages && (
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          )}

          {hasPrevPage && (
            <PaginationItem>
              <PaginationLink
                href={
                  !!locationId
                    ? `/blog/page/${page - 1}?locationId=${locationId}`
                    : `/blog/page/${page - 1}`
                }
                onClick={() => dispatch(setBlogCurrentPage(page - 1))}
              >
                {page - 1}
              </PaginationLink>
            </PaginationItem>
          )}

          <PaginationItem>
            <PaginationLink
              isActive
              href={
                !!locationId ? `/blog/page/${page}?locationId=${locationId}` : `/blog/page/${page}`
              }
              onClick={() => dispatch(setBlogCurrentPage(page))}
            >
              {page}
            </PaginationLink>
          </PaginationItem>

          {hasNextPage && (
            <PaginationItem>
              <PaginationLink
                href={
                  !!locationId
                    ? `/blog/page/${page + 1}?locationId=${locationId}`
                    : `/blog/page/${page + 1}`
                }
                onClick={() => dispatch(setBlogCurrentPage(page + 1))}
              >
                {page + 1}
              </PaginationLink>
            </PaginationItem>
          )}

          {hasExtraNextPages && (
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          )}

          <PaginationItem>
            <PaginationNext
              disabled={!hasNextPage}
              href={
                !!locationId
                  ? `/blog/page/${page + 1}?locationId=${locationId}`
                  : `/blog/page/${page + 1}`
              }
              onClick={() => {
                if (hasNextPage) dispatch(setBlogCurrentPage(page + 1))
              }}
              className={cn({ 'pointer-events-none': !hasNextPage })}
            />
          </PaginationItem>
        </PaginationContent>
      </PaginationComponent>
    </div>
  )
}
