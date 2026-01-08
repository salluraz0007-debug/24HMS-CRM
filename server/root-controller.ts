import { Engine, SYSTEM_CONFIG } from "./engine";
import express, { Request, Response, NextFunction } from "express";

const router = express.Router();

/**
 * ROOT SUPER-ADMIN AUTHORIZATION LAYER
 */
export const rootAuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const adminId = req.headers["x-admin-id"];
  
  if (adminId !== SYSTEM_CONFIG.ROOT_ADMIN_ID) {
    return res.status(403).json({
      status: "ACCESS_DENIED",
      code: "AUTH_001",
      message: "Insufficient clearance for global root access."
    });
  }
  
  next();
};

/**
 * SYSTEM STATUS - GLOBAL LOAD BALANCER STATUS
 */
router.get("/status", async (req, res) => {
  const nodes = ["US-EAST-1", "EU-WEST-1", "AP-SOUTH-1"];
  const node = await Engine.balanceLoad(nodes);
  
  res.json({
    engine_status: "ONLINE",
    version: SYSTEM_CONFIG.VERSION,
    active_node: node,
    timestamp: new Date().toISOString()
  });
});

/**
 * VAULT DATA ACCESS - ROOT ONLY
 */
router.post("/vault/secure", rootAuthMiddleware, (req, res) => {
  const { data } = req.body;
  const encrypted = Engine.encryptVaultData(JSON.stringify(data));
  
  res.json({
    status: "VAULT_SECURED",
    payload: encrypted
  });
});

export default router;
