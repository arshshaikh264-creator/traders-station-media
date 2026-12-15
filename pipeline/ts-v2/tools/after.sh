#!/bin/bash
# tools/after.sh PREV N : wait for reelPREV done, then render+mix reelN
cd /home/user/traders_station; while [ ! -f reel$1/out/reel.done ]; do sleep 20; done; tools/run_reel.sh $2
