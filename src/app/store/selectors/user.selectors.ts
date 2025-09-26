import { createSelector } from '@ngrx/store';
export const selectUsersState = (state: any) => state.users;
export const selectAllUsers = createSelector(selectUsersState, (s: any) => s?.users ?? []);
export const selectUsersLoading = createSelector(selectUsersState, (s: any) => s?.loading ?? false);
