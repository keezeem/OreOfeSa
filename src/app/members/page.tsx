import React from 'react'
import { getMembers } from '../actions/memberActions'
import MemberCard from './MemberCard';
import { fetchCurrentUserLikeIds } from '../actions/likeActions';
import PaginationComponent from '@/components/PaginationComponent';
import { GetMemberParams } from '@/types';
import EmptyState from '@/components/EmptyState';

export const metadata = {
  title: 'Discover',
};

export default async function MembersPage({ searchParams }: { searchParams: GetMemberParams }) {
  const {items: members, totalCount} = await getMembers(searchParams);
  const likeIds = await fetchCurrentUserLikeIds();

  return (
    <>
      {!members || members.length === 0 ? (
        <EmptyState resetCount />
      ) : (
        <>
          <div className='nm-grid'>
            {members && members.map(member => (
              <MemberCard member={member} key={member.id} likeIds={likeIds} />
            ))}
          </div>
          <PaginationComponent totalCount={totalCount} />
        </>
      )}
    </>

  )
}
