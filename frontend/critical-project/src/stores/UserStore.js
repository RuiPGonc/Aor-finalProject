import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {backendLogout, } from "../pages/Logout/actions"


const initialState = {
    nickname: "",
    userId: "",
    token: "",
    contestManager: "",
    profileComplete:"",
    language:"en",
    mediatype: {},
    notifications: [],
    messages:[]
  };

export const useStore = create(
    persist(
        (set) => ({
            ...initialState,                                         
                updateToken: (token) => set ({ token }),            

                updateNickname: (nickname) => set({ nickname }),

                updateUserId: (userId) => set({ userId }),

                updateProfileComplete: (profileComplete) => set ({ profileComplete }),

                updateContestManager: (contestManager) => set ({ contestManager }),

                updateLanguage: (language) => set ({ language }),

                 //notificações WS
                updateNotifications:(notifications)=>set({notifications}),
                addNotification:(newNotification)=>set((state)=>({notifications:[...state.notifications,newNotification]})),
                setNotificationsEmpty:()=>set(()=>({notifications:[]})),

                //Mnsagens WS
                updateMessages:(messages)=>set({messages}),
                addMessages:(newMessage)=>set((state)=>({messages:[...state.messages,newMessage]})),
                setEmptyMessages:()=>set(()=>({messages:[]})),


                logout: async (token, callback) => {
                    backendLogout(token)
                      .then(() => {
                        set(initialState);
                        if (typeof callback === "function") callback();
                      })
                      .catch((error) => {
                        console.error("Logout error:", error);
                      });
                  }, // clears the entire store, actions included
            }),
            
            {
                name: 'critical-store',
                storage: createJSONStorage(() => sessionStorage)
            }
    )
);
