import { Injectable, inject } from '@angular/core';
import { Actions, ofType, createEffect } from '@ngrx/effects';
import { mergeMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import * as UserActions from '../actions/user.actions';
import { UserService } from '../../services/user.service';

@Injectable()
export class UserEffects {
    private actions$ = inject(Actions);      
  private userService = inject(UserService);
  // constructor(private actions$: Actions, private userService: UserService) {
  //   console.log('Actions injected:', this.actions$);
  // }

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadUsers),
      mergeMap(() =>
        this.userService.getUsers().pipe(
          map(users => UserActions.loadUsersSuccess({ users })),
          catchError(error => of(UserActions.loadUsersFailure({ error })))
        )
      )
    )
  );

  addUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.addUser),
      mergeMap(action =>
        this.userService.addUser((action as any).user).pipe(
          map(() => UserActions.loadUsers()),
          catchError(error => of(UserActions.loadUsersFailure({ error })))
        )
      )
    )
  );

  updateUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.updateUser),
      mergeMap(action =>
        this.userService.updateUser((action as any).user).pipe(
          map(() => UserActions.loadUsers()),
          catchError(error => of(UserActions.loadUsersFailure({ error })))
        )
      )
    )
  );

  deleteUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.deleteUser),
      mergeMap(action =>
        this.userService.deleteUser((action as any).id).pipe(
          map(() => UserActions.loadUsers()),
          catchError(error => of(UserActions.loadUsersFailure({ error })))
        )
      )
    )
  );
}
